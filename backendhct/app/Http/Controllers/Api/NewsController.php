<?php

namespace App\Http\Controllers\Api;

use Illuminate\Support\Facades\Log;
use App\Models\Tag;
use App\Models\News;
use App\Models\Categories;
use Illuminate\Support\Str;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class NewsController extends Controller
{
    // 📰 PUBLIC - List published news
    public function index()
    {
        try {
            $news = News::with(['author:id,name,email', 'category:id,name'])
                ->where('status', 'published')
                ->latest()
                ->get();

            // Load tags manually dengan error handling
            $news->each(function($item) {
                try {
                    $item->tags;
                } catch (\Exception $e) {
                    Log::error("Error loading tags for news {$item->id}: " . $e->getMessage());
                    $item->tags = [];
                }
            });

            return response()->json([
                'status' => 'success',
                'data' => $news,
                'count' => $news->count()
            ]);
        } catch (\Exception $e) {
            Log::error("Error in index: " . $e->getMessage());
            return response()->json([
                'status' => 'error',
                'message' => 'Failed to fetch news'
            ], 500);
        }
    }

    // 📰 AUTHENTICATED - List ALL news (for management)
    public function allNews()
    {
        try {
            // Load both 'category' (belongsTo, single) dan 'categories' (belongsToMany, multiple)
            $news = News::with(['author:id,name,email', 'category:id,name', 'categories:id,name'])
                ->latest()
                ->get();

            // Load tags manually dengan error handling
            $news->each(function($item) {
                try {
                    $item->tags;
                } catch (\Exception $e) {
                    Log::error("Error loading tags for news {$item->id}: " . $e->getMessage());
                    $item->tags = [];
                }
            });

            return response()->json([
                'status' => 'success',
                'data' => $news,
                'count' => $news->count()
            ]);
        } catch (\Exception $e) {
            Log::error("Error in allNews: " . $e->getMessage());
            return response()->json([
                'status' => 'error',
                'message' => 'Failed to fetch news: ' . $e->getMessage()
            ], 500);
        }
    }

    // 📰 PUBLIC - Detail by slug
    public function show($slug)
    {
        return News::with(['author:id,name', 'category:id,name', 'tags'])
            ->where('slug', $slug)
            ->where('status', 'published')
            ->firstOrFail();
    }

    // ✍️ CREATE (AUTH)
    public function store(Request $request)
    {
        // Get category_ids - try JSON first, then FormData array
        $categoryIds = null;
        
        if ($request->has('category_ids_json')) {
            $categoryIds = json_decode($request->input('category_ids_json'), true);
            Log::info("📥 Store - Got category_ids_json:", ['value' => $categoryIds]);
        } elseif ($request->has('category_ids')) {
            $categoryIds = $request->input('category_ids');
            Log::info("📥 Store - Got category_ids:", ['value' => $categoryIds, 'type' => gettype($categoryIds)]);
        }
        
        // Ensure it's an array of integers
        if ($categoryIds) {
            if (!is_array($categoryIds)) {
                $decoded = json_decode($categoryIds, true);
                if (is_array($decoded)) {
                    $categoryIds = $decoded;
                } else {
                    $categoryIds = [$categoryIds];
                }
            }
            $categoryIds = array_map('intval', $categoryIds);
            Log::info("✅ Store - Final categoryIds:", $categoryIds);
        } else {
            $categoryIds = [];
        }

        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required',
            'thumbnail' => 'nullable|image|max:2048',
            'tags' => 'nullable|array',
            'tags.*' => 'string|max:50',
        ]);

        // Validate categories separately
        if (empty($categoryIds)) {
            return response()->json(['message' => 'At least one category is required'], 422);
        }

        foreach ($categoryIds as $catId) {
            $exists = Categories::find($catId);
            if (!$exists) {
                return response()->json(['message' => "Category ID $catId not found"], 422);
            }
        }

        $slug = Str::slug($request->title) . '-' . time();

        $path = null;
        if ($request->hasFile('thumbnail')) {
            $path = $request->file('thumbnail')->store('news', 'public');
        }

        $news = News::create([
            'user_id' => $request->user()->id,
            'category_id' => $categoryIds[0] ?? null, // For backward compatibility
            'title' => $request->title,
            'slug' => $slug,
            'excerpt' => Str::limit(strip_tags($request->content), 150),
            'content' => $request->content,
            'thumbnail' => $path,
            'status' => 'draft',
        ]);

        // Attach all selected categories ke pivot table
        $news->categories()->attach($categoryIds);
        Log::info("✅ News created with ID: " . $news->id . ", attached categories: " . json_encode($categoryIds));

        // Handle tags
        if ($request->has('tags') && is_array($request->tags)) {
            $tagIds = [];
            foreach ($request->tags as $tagName) {
                $tag = Tag::firstOrCreate(
                    ['name' => $tagName],
                    ['slug' => Str::slug($tagName)]
                );
                $tagIds[] = $tag->id;
            }
            $news->tags()->sync($tagIds);
        }

        return response()->json($news->load(['categories', 'tags']), 201);
    }

    // ✏️ UPDATE
    public function update(Request $request, $id)
    {
        $news = News::findOrFail($id);

        // Convert category_ids string to array jika diperlukan
        $categoryIds = null;
        
        // Try to get category_ids_json first (sent as JSON from frontend)
        if ($request->has('category_ids_json')) {
            $categoryIds = json_decode($request->input('category_ids_json'), true);
            Log::info("📥 Got category_ids_json:", ['value' => $categoryIds]);
        } 
        // Otherwise try category_ids[] (FormData array)
        elseif ($request->has('category_ids')) {
            $categoryIds = $request->input('category_ids');
            Log::info("📥 Got category_ids:", ['value' => $categoryIds, 'type' => gettype($categoryIds)]);
        }
        
        Log::info("📥 Initial categoryIds state:", ['value' => $categoryIds, 'type' => gettype($categoryIds)]);
        
        // Ensure it's an array of integers
        if ($categoryIds) {
            if (!is_array($categoryIds)) {
                // Try to parse as JSON string
                $decoded = json_decode($categoryIds, true);
                if (is_array($decoded)) {
                    $categoryIds = $decoded;
                } else {
                    $categoryIds = [$categoryIds];
                }
            }
            // Convert all values to integers
            $categoryIds = array_map('intval', $categoryIds);
            Log::info("✅ Final categoryIds array:", $categoryIds);
        }

        $request->validate([
            'title' => 'nullable|string|max:255',
            'content' => 'nullable',
            'status' => 'nullable|in:draft,published',
            'tags' => 'nullable|array',
            'tags.*' => 'string|max:50',
        ]);

        // Validate categories separately if provided
        if ($categoryIds && is_array($categoryIds) && !empty($categoryIds)) {
            foreach ($categoryIds as $catId) {
                $exists = Categories::find($catId);
                if (!$exists) {
                    return response()->json(['message' => "Category ID $catId not found"], 422);
                }
            }
        }

        // Build update data carefully - ONLY include provided fields
        $updateData = [];
        if ($request->has('title') && $request->input('title') !== null) {
            $updateData['title'] = $request->input('title');
        }
        if ($request->has('content') && $request->input('content') !== null) {
            $updateData['content'] = $request->input('content');
        }
        if ($request->has('status') && $request->input('status') !== null) {
            $updateData['status'] = $request->input('status');
        }
        
        // Set primary category_id to first category (MUST be integer, never array!)
        if ($categoryIds && is_array($categoryIds) && count($categoryIds) > 0) {
            $firstCatId = intval($categoryIds[0]);
            Log::info("✅ Setting category_id to:", ['value' => $firstCatId, 'type' => gettype($firstCatId)]);
            $updateData['category_id'] = $firstCatId;
        }

        Log::info("✅ Final updateData:", $updateData);
        
        $news->update($updateData);

        // Sync categories ke pivot table jika provided
        if ($categoryIds) {
            $news->categories()->sync($categoryIds);
            Log::info("✅ News updated with ID: " . $news->id . ", synced categories: " . json_encode($categoryIds));
        }

        if ($request->status === 'published' && !$news->published_at) {
            $news->published_at = now();
            $news->save();
        }

        // Handle tags update
        if ($request->has('tags') && is_array($request->tags)) {
            $tagIds = [];
            foreach ($request->tags as $tagName) {
                $tag = Tag::firstOrCreate(
                    ['name' => $tagName],
                    ['slug' => Str::slug($tagName)]
                );
                $tagIds[] = $tag->id;
            }
            $news->tags()->sync($tagIds);
        } elseif ($request->has('tags')) {
            // Jika tags dikirim tapi kosong, hapus semua tags
            $news->tags()->detach();
        }

        return response()->json($news->load(['categories', 'tags']));
    }

    // 🗑 DELETE
    public function destroy($id)
    {
        $news = News::findOrFail($id);
        $news->categories()->detach(); // Detach categories dari pivot table
        $news->tags()->detach(); // Detach tags
        $news->delete();
        return response()->json(['message' => 'Deleted']);
    }
}

