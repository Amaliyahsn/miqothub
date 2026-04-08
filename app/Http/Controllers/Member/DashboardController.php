<?php

namespace App\Http\Controllers\Member;

use App\Http\Controllers\Controller;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        // Cek apakah user adalah admin (lempar ke dashboard admin jika nyasar)
        if ($user->role === 'admin') {
            return redirect()->route('admin.dashboard');
        }

        // Pengecekan Gatekeeper: Apakah identitas penting sudah diisi?
        // Asumsi: phone dan address adalah field wajib sebelum bisa beli kelas
        if (empty($user->phone) || empty($user->address)) {
            // Jika belum lengkap, arahkan ke halaman lengkapi profil
            return redirect()->route('member.profile.complete')
                ->with('warning', 'Silakan lengkapi data diri Anda terlebih dahulu sebelum memilih kelas pelatihan.');
        }

        // Jika sudah lengkap, tampilkan Dashboard Member (nanti berisi kelas yang sudah dibeli)
        // Untuk sekarang, kita ambil data kelas yang sudah dimiliki user (berstatus approved)
        $myCourses = $user->courses()->get();

        return Inertia::render('Member/Dashboard', [
            'myCourses' => $myCourses
        ]);
    }
}