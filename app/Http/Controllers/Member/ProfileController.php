<?php

namespace App\Http\Controllers\Member;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProfileController extends Controller
{
    public function edit()
    {
        // Tampilkan form lengkapi profil
        return Inertia::render('Member/CompleteProfile');
    }

    public function update(Request $request)
    {
        $user = auth()->user();

        $validated = $request->validate([
            'phone' => 'required|string|max:20',
            'gender' => 'required|in:L,P',
            'occupation' => 'required|string|max:100',
            'address' => 'required|string|min:10',
        ]);

        $user->update($validated);

        // Setelah sukses, lempar kembali ke dashboard (yang otomatis akan lolos Gatekeeper)
        return redirect()->route('dashboard')->with('message', 'Profil berhasil dilengkapi!');
    }
}