<?php

namespace App\Http\Controllers\Api;

use App\Models\Logo;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Cache;

class LogoController extends Controller
{
    // 🔓 GET LOGO (PUBLIC)
    public function show()
    {
        $data = Cache::remember('branding', 60, function () {
            $logo = Logo::first();

            return [
                'logo' => $logo?->name_logo,   // ✅ SESUAI DB
                'site_name' => $logo?->site_name,
            ];
        });

        return response()->json($data);
    }

    // 🔐 UPDATE LOGO
    public function update(Request $request)
    {
        $request->validate([
            'site_name' => 'required|string|max:255',
            'logo' => 'nullable|image|mimes:webp,avif|max:2048',
        ]);

        $logo = Logo::first() ?? new Logo();

        if ($request->hasFile('logo')) {
            if ($logo->name_logo) {
                Storage::disk('public')->delete($logo->name_logo);
            }

            $file = $request->file('logo');
            $filename = 'logo_' . time() . '.' . $file->getClientOriginalExtension();
            $path = $file->storeAs('logos', $filename, 'public');

            $logo->name_logo = $path; // ✅ BENAR
        }

        $logo->site_name = $request->site_name;
        $logo->save();

        Cache::forget('branding');

        return response()->json([
            'message' => 'Branding updated',
            'data' => [
                'logo' => $logo->name_logo,
                'site_name' => $logo->site_name,
            ],
        ]);
    }
}
