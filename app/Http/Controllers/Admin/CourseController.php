<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Course;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CourseController extends Controller
{
    public function index()
    {
        $courses = Course::latest()->paginate(10);
        return Inertia::render('Admin/Courses/Index', [
            'courses' => $courses
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'duration_value' => 'nullable|integer|min:1',
            'duration_unit' => 'nullable|required_with:duration_value|in:minutes,days,months,years',
        ]);

        Course::create($request->all());

        return redirect()->back()->with('message', 'Kelas berhasil ditambahkan');
    }

    public function update(Request $request, Course $course)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'duration_value' => 'nullable|integer|min:1',
            'duration_unit' => 'nullable|required_with:duration_value|in:minutes,days,months,years',
        ]);

        $course->update($request->all());

        return redirect()->back()->with('message', 'Kelas berhasil diperbarui');
    }

    public function destroy(Course $course)
    {
        $course->delete();
        return redirect()->back()->with('message', 'Kelas berhasil dihapus');
    }
}