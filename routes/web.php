<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\AdminManagerController;
use App\Http\Controllers\Admin\MemberManagerController;
use App\Http\Middleware\EnsureUserIsAdmin;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// ==========================================
// 1. PUBLIC ROUTES (Landing Page)
// ==========================================
Route::get('/', function () {
    return Inertia::render('Landing', [
        // Mengirim status agar React tahu apakah rute login/register tersedia
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
    ]);
})->name('home');

// ==========================================
// 2. MEMBER / PETUGAS ROUTES 
// ==========================================
// Hanya bisa diakses jika sudah login
Route::middleware(['auth', 'verified'])->group(function () {
    
    // Dashboard Member (Akan kita ubah untuk ngecek profil)
    Route::get('/dashboard', [\App\Http\Controllers\Member\DashboardController::class, 'index'])->name('dashboard');

    // Halaman Melengkapi Profil
    Route::get('/complete-profile', [\App\Http\Controllers\Member\ProfileController::class, 'edit'])->name('member.profile.complete');
    Route::post('/complete-profile', [\App\Http\Controllers\Member\ProfileController::class, 'update'])->name('member.profile.update');

    // Katalog Kelas (Hanya bisa diakses jika profil lengkap)
    Route::get('/courses', [\App\Http\Controllers\Member\CourseController::class, 'index'])->name('member.courses.index');


    // Manajemen Profil User (Bawaan Breeze)
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// ==========================================
// 3. ADMIN ROUTES
// ==========================================
// Hanya bisa diakses oleh role 'admin'
Route::middleware(['auth', 'verified', EnsureUserIsAdmin::class])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        
        // Dashboard Khusus Admin
        Route::get('/dashboard', function () {
            return Inertia::render('Admin/Dashboard');
        })->name('dashboard');

        // Manajemen User & Petugas
        Route::get('/users', [UserController::class, 'index'])->name('users.index');
        Route::post('/users', [UserController::class, 'store'])->name('users.store');
        
        Route::get('/admins', [AdminManagerController::class, 'index'])->name('admins.index');
        Route::post('/admins', [AdminManagerController::class, 'store'])->name('admins.store');
        Route::put('/admins/{user}', [AdminManagerController::class, 'update'])->name('admins.update'); // Tambahkan ini
        Route::delete('/admins/{user}', [AdminManagerController::class, 'destroy'])->name('admins.destroy');


        Route::get('/members', [MemberManagerController::class, 'index'])->name('members.index');
        Route::post('/members', [MemberManagerController::class, 'store'])->name('members.store');
        Route::put('/members/{user}', [MemberManagerController::class, 'update'])->name('members.update');
        Route::delete('/members/{user}', [MemberManagerController::class, 'destroy'])->name('members.destroy');
        
});

// ==========================================
// 4. AUTH ROUTES (Login, Register, dll)
// ==========================================
// File ini dibuat otomatis oleh Laravel Breeze
require __DIR__.'/auth.php';