<?php

namespace App\Http\Controllers\Api;

use App\Models\Categories;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class CategoryController extends Controller
{

    // Create Category
    public function createCategory(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:categories',
            'description' => 'nullable|string',
        ]);

        $category = Categories::create([
            'name' => $validated['name'],
            'description' => $validated['description'] ?? null,
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Category created successfully',
            'data' => $category,
        ], 201);
    }

    // Update Category
    public function updateCategory(Request $request, $id)
    {
        $category = Categories::findOrFail($id);
        $category->update($request->all()); // Mass assignment
        return response()->json(['message' => 'Category updated successfully', 'data' => $category]);
   
    }
    // Delete Category
    public function destroyCategory($id)
    {                               
        $category = Categories::findOrFail($id);
        $category->delete();
    }

    // Get Categories with Pagination and Search
    public function getCategories(Request $request)
    {
        $search = $request->query('search');
        $categories = Categories::when($request->search, function ($query, $search) {
            $query->where('name', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
        })
        ->orderBy('id', 'desc')
        ->paginate(5);
        return response()->json([
            'status' => 'success',
            'data' => $categories->items(),
            'pagination' => [
                'current_page' => $categories->currentPage(),
                'last_page' => $categories->lastPage(),
                'per_page' => $categories->perPage(),
                'total' => $categories->total(),
            ],
        ]);
    
    }
}
