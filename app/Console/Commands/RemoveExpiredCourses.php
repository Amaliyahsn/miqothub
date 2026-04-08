<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class RemoveExpiredCourses extends Command
{
    protected $signature = 'courses:remove-expired';
    protected $description = 'Menghapus user dari kelas jika waktu aktif sudah habis';

    public function handle()
    {
        // Menghapus data di pivot table course_user yang expires_at nya sudah lewat dari waktu sekarang
        $deleted = DB::table('course_user')
            ->whereNotNull('expires_at')
            ->where('expires_at', '<', Carbon::now())
            ->delete();

        $this->info("Berhasil menghapus {$deleted} akses kelas yang kadaluwarsa.");
    }
}