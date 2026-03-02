<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Social;
use Illuminate\Http\Request;

class SocialController extends Controller
{
    public function index()
    {
        return response()->json(
            Social::select('id', 'link')->get()
        );
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'link' => 'required|url',
        ]);

        return response()->json(
            Social::create($data),
            201
        );
    }

    public function update(Request $request, $id)
    {
        $social = Social::findOrFail($id);

        $data = $request->validate([
            'link' => 'required|url',
        ]);

        $social->update($data);

        return response()->json($social);
    }
}
