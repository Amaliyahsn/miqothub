<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Course;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class MemberManagerController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Members/Index', [
            'members' => User::where('role', 'member')->with('courses')->latest()->get(),
            'courses' => Course::all(), // Kirim daftar kelas untuk pilihan di modal
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|unique:users',
            'password' => 'required|min:8',
            'course_ids' => 'required|array', // Array ID kelas yang dipilih
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => 'member',
        ]);

        // Hubungkan member dengan kelas-kelas yang dipilih
        $user->courses()->attach($validated['course_ids']);

        return redirect()->back()->with('message', 'Member berhasil ditambahkan!');
    }

    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,'.$user->id,
            'course_ids' => 'required|array',
        ]);

        $user->update([
            'name' => $validated['name'],
            'email' => $validated['email'],
        ]);

        // Update relasi kelas (menghapus yang lama, menambah yang baru secara otomatis)
        $user->courses()->sync($validated['course_ids']);

        return redirect()->back()->with('message', 'Data member diperbarui!');
    }
}
