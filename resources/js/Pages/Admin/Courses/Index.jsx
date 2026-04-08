import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import PrimaryButton from '@/Components/PrimaryButton';
import DangerButton from '@/Components/DangerButton';
import SecondaryButton from '@/Components/SecondaryButton';
import CourseFormModal from './Partials/CourseFormModal';

export default function Index({ auth, courses, flash }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState(null);

    // Buka modal untuk tambah atau edit
    const openModal = (course = null) => {
        setSelectedCourse(course);
        setIsModalOpen(true);
    };

    // Tutup modal
    const closeModal = () => {
        setSelectedCourse(null);
        setIsModalOpen(false);
    };

    // Hapus kelas
    const deleteCourse = (id) => {
        if (confirm('Apakah Anda yakin ingin menghapus kelas ini? Data user yang tergabung juga akan terpengaruh.')) {
            router.delete(route('admin.courses.destroy', id));
        }
    };

    // Format mata uang Rupiah
    const formatRupiah = (number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(number);
    };

    // Render badge batas waktu
    const renderDuration = (value, unit) => {
        if (!value || !unit) {
            return (
                <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                    Selamanya (Lifetime)
                </span>
            );
        }

        const units = {
            'minutes': 'Menit',
            'days': 'Hari',
            'months': 'Bulan',
            'years': 'Tahun'
        };

        return (
            <span className="inline-flex items-center rounded-md bg-orange-50 px-2 py-1 text-xs font-medium text-orange-700 ring-1 ring-inset ring-orange-600/20">
                {value} {units[unit]}
            </span>
        );
    };

    return (
        <AdminLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Manajemen Kelas (Course)</h2>}
        >
            <Head title="Manajemen Kelas" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    
                    {/* Pesan Sukses */}
                    {flash?.message && (
                        <div className="mb-4 p-4 text-sm text-green-800 rounded-lg bg-green-50" role="alert">
                            {flash.message}
                        </div>
                    )}

                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            
                            {/* Tombol Tambah */}
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-lg font-medium">Daftar Kelas</h3>
                                <PrimaryButton onClick={() => openModal()}>
                                    + Tambah Kelas Baru
                                </PrimaryButton>
                            </div>

                            {/* Tabel Data */}
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left text-gray-500">
                                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
                                        <tr>
                                            <th scope="col" className="px-6 py-3">Nama Kelas</th>
                                            <th scope="col" className="px-6 py-3">Harga</th>
                                            <th scope="col" className="px-6 py-3 text-center">Batas Waktu</th>
                                            <th scope="col" className="px-6 py-3 text-center">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {courses.data.length > 0 ? (
                                            courses.data.map((course) => (
                                                <tr key={course.id} className="bg-white border-b hover:bg-gray-50">
                                                    <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                                                        {course.name}
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        {formatRupiah(course.price)}
                                                    </td>
                                                    <td className="px-6 py-4 text-center">
                                                        {renderDuration(course.duration_value, course.duration_unit)}
                                                    </td>
                                                    <td className="px-6 py-4 text-center">
                                                        <div className="flex justify-center gap-2">
                                                            <SecondaryButton onClick={() => openModal(course)}>
                                                                Edit
                                                            </SecondaryButton>
                                                            <DangerButton onClick={() => deleteCourse(course.id)}>
                                                                Hapus
                                                            </DangerButton>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                                                    Belum ada kelas yang ditambahkan.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            {/* Pagination (Jika menggunakan paginate(10) di Controller) */}
                            {courses.links && courses.links.length > 3 && (
                                <div className="mt-4 flex justify-center">
                                    <div className="flex gap-1">
                                        {courses.links.map((link, index) => (
                                            <button
                                                key={index}
                                                onClick={() => link.url && router.get(link.url)}
                                                disabled={!link.url}
                                                className={`px-3 py-1 border rounded text-sm ${
                                                    link.active
                                                        ? 'bg-indigo-600 text-white border-indigo-600'
                                                        : 'bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50'
                                                }`}
                                                dangerouslySetInnerHTML={{ __html: link.label }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                        </div>
                    </div>
                </div>
            </div>

            {/* Modal Form */}
            <CourseFormModal 
                show={isModalOpen} 
                onClose={closeModal} 
                course={selectedCourse} 
            />

        </AdminLayout>
    );
}