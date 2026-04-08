<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Course;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class MemberSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // 1. Ambil semua ID kelas yang tersedia dari database
        $courseIds = Course::pluck('id')->toArray();

        // 2. Data Member
        $members = [
            [
                'name' => 'Dimas Fiebry',
                'email' => 'dimas@example.com',
                'password' => Hash::make('password123'),
                'role' => 'member',
                'email_verified_at' => now(),
            ],
            [
                'name' => 'Siti Aminah',
                'email' => 'siti@example.com',
                'password' => Hash::make('password123'),
                'role' => 'member',
                'email_verified_at' => now(),
            ],
            [
                'name' => 'Budi Santoso',
                'email' => 'budi@example.com',
                'password' => Hash::make('password123'),
                'role' => 'member',
                'email_verified_at' => now(),
            ],
        ];

        foreach ($members as $memberData) {
            // Simpan User
            $user = User::create($memberData);

            // 3. Hubungkan User ke Kelas
            // Kita ambil 1 sampai 3 ID kelas secara acak untuk setiap member
            $randomCourses = array_rand(array_flip($courseIds), rand(1, 3));
            
            // Jika array_rand mengembalikan satu ID (bukan array), bungkus jadi array
            $coursesToAttach = is_array($randomCourses) ? $randomCourses : [$randomCourses];

            // Masukkan ke tabel pivot course_user
            $user->courses()->attach($coursesToAttach);
        }
    }
}