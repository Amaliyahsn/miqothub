<?php

namespace App\Http\Controllers\Member;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\Transaction; // Pastikan model ini di-import
use Illuminate\Http\Request;
use Inertia\Inertia;

class CourseController extends Controller
{
    // Fungsi untuk mengecek kelengkapan profil (bisa juga dijadikan Middleware)
    private function isProfileComplete($user)
    {
        return !empty($user->address) && !empty($user->phone) && !empty($user->gender) && !empty($user->occupation);
    }

    public function index()
    {
        $user = auth()->user();

        // 1. Cek kelengkapan identitas
        if (!$this->isProfileComplete($user)) {
            // Arahkan ke halaman pelengkapan profil (sesuaikan nama route-nya)
            return redirect()->route('member.profile.complete')
                ->with('message', 'Silakan lengkapi identitas Anda terlebih dahulu sebelum membeli kelas.');
        }

        // 2. Tampilkan kelas jika profil sudah lengkap
        $courses = Course::latest()->get();

        return Inertia::render('Member/Courses/Index', [
            'courses' => $courses
        ]);
    }

    public function checkout(Course $course)
    {
        $user = auth()->user();

        if (!$this->isProfileComplete($user)) {
            return redirect()->route('member.profile.complete');
        }

        return Inertia::render('Member/Courses/Checkout', [
            'course' => $course
        ]);
    }

    public function processCheckout(Request $request, Course $course)
    {
        $request->validate([
            'payment_proof' => 'required|image|mimes:jpeg,png,jpg|max:2048',
        ]);

        // Simpan bukti pembayaran
        $path = $request->file('payment_proof')->store('payments', 'public');

        // Buat data transaksi (Asumsi kolom di tabel transactions Anda seperti ini)
        // Sesuaikan dengan migration transactions Anda
        $transaction = Transaction::create([
            'user_id' => auth()->id(),
            'course_id' => $course->id, // Jika langsung relasi ke course
            'total_price' => $course->price,
            'payment_proof' => $path,
            'status' => 'pending', // pending, approved, rejected
        ]);

        // Opsional: Jika menggunakan TransactionDetail
        // TransactionDetail::create(['transaction_id' => $transaction->id, 'course_id' => $course->id]);

        return redirect()->route('member.dashboard')
            ->with('message', 'Checkout berhasil. Menunggu verifikasi admin.');
    }
}