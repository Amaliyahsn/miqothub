<?php

namespace Database\Seeders;

use App\Models\Course;
use Illuminate\Database\Seeder;

class CourseSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $courses = [
            [
                'name' => 'Bimbingan Manasik Haji Dasar',
                'description' => 'Pelatihan komprehensif mengenai rukun, wajib, dan sunnah haji beserta tata cara pelaksanaannya di tanah suci.',
            ],
            [
                'name' => 'Manajemen Layanan Kloter',
                'description' => 'Mempelajari cara mengelola rombongan, administrasi dokumen, dan komunikasi efektif dengan jemaah selama perjalanan.',
            ],
            [
                'name' => 'Kesehatan & P3K Jemaah',
                'description' => 'Penanganan pertama pada masalah kesehatan yang sering dialami jemaah haji, seperti heat stroke, dehidrasi, dan kelelahan ekstrim.',
            ],
            [
                'name' => 'Fiqih Ibadah Kontemporer',
                'description' => 'Membahas studi kasus dan fatwa terbaru mengenai permasalahan fiqih yang sering muncul saat ibadah haji di masa modern.',
            ],
            [
                'name' => 'Bahasa Arab Praktis (Harian)',
                'description' => 'Pengenalan kosakata dan percakapan dasar bahasa Arab untuk memudahkan komunikasi dengan petugas lokal di Arab Saudi.',
            ],
        ];

        foreach ($courses as $course) {
            Course::create($course);
        }
    }
}