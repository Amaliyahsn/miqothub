<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class UserController extends Controller
{
    // Menampilkan daftar user
    public function index()
    {
        // Ambil semua user terbaru
        $users = User::latest()->get(); 
        
        return Inertia::render('Admin/Users/Index', [
            'users' => $users
        ]);
    }

    // Menyimpan user baru dari form React
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8',
            'role' => 'required|in:admin,member',
            'profile_photo' => 'nullable|image|mimes:jpeg,png,jpg|max:2048', // Maksimal 2MB
        ]);

        $photoPath = null;
        if ($request->hasFile('profile_photo')) {
            // Simpan gambar ke folder 'profile-photos' di storage public
            $photoPath = $request->file('profile_photo')->store('profile-photos', 'public');
        }

        User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => $validated['role'],
            'profile_photo' => $photoPath,
        ]);

        return redirect()->route('admin.users.index')->with('message', 'User berhasil ditambahkan!');
    }

    // Fungsi update dan delete bisa dilanjutkan dengan pola yang sama...
}
