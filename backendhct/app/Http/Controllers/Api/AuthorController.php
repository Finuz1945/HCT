<?php

namespace App\Http\Controllers\Api;

use App\Models\User;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Hash;

class AuthorController extends Controller
{
    // 📋 LIST AUTHORS + SEARCH + PAGINATION
    public function index(Request $request)
    {
        $search = $request->query('search');

        $authors = User::where('role', 'Author')
            ->when($search, function ($query) use ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                      ->orWhere('username', 'like', "%{$search}%")
                      ->orWhere('email', 'like', "%{$search}%");
                });
            })
            ->orderBy('id', 'desc')
            ->paginate(5);

        return response()->json([
            'status' => 'success',
            'data' => $authors->items(),
            'pagination' => [
                'current_page' => $authors->currentPage(),
                'last_page' => $authors->lastPage(),
                'per_page' => $authors->perPage(),
                'total' => $authors->total(),
            ],
        ]);
    }

    // ➕ CREATE AUTHOR
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'username' => 'required|string|max:255|unique:users',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:6',
            'role' => 'required|in:Author,Admin',
        ]);

        $author = User::create([
            'name' => $validated['name'],
            'username' => $validated['username'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => $validated['role'],
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Author created successfully',
            'data' => $author,
        ], 201);
    }

    // ✏️ UPDATE AUTHOR
    public function update(Request $request, $id)
    {
        $author = User::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'username' => 'required|string|max:255|unique:users,username,' . $author->id,
            'email' => 'required|string|email|max:255|unique:users,email,' . $author->id,
            'password' => 'nullable|string|min:6',
            'role' => 'nullable|in:Author,Admin',
        ]);

        $author->update([
            'name' => $validated['name'],
            'username' => $validated['username'],
            'email' => $validated['email'],
            'role' => $validated['role'] ?? $author->role,
            'password' => $validated['password']
                ? Hash::make($validated['password'])
                : $author->password,
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Author updated successfully',
            'data' => $author,
        ]);
    }

    // 🗑 DELETE AUTHOR
    public function destroy($id)
    {
        User::findOrFail($id)->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Author deleted successfully',
        ]);
    }
}
