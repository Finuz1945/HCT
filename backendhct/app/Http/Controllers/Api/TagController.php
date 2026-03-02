<?php

namespace App\Http\Controllers\Api;

use App\Models\Tag;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class TagController extends Controller
{
    // 📌 GET all tags with count
    public function index()
    {
        return Tag::withCount('news')
            ->orderBy('name')
            ->get();
    }

    // 📌 GET tag by slug with related news
    public function show($slug)
    {
        return Tag::where('slug', $slug)
            ->with('news:id,title,slug,excerpt,thumbnail,status,published_at')
            ->firstOrFail();
    }
}
