import React from 'react';
import { Head, Link } from '@inertiajs/react';
import MemberLayout from '@/Layouts/MemberLayout';

export default function Index({ auth, courses }) {
    const formatRupiah = (number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency', currency: 'IDR', minimumFractionDigits: 0,
        }).format(number);
    };

    return (
        <MemberLayout user={auth.user} header={<h2 className="font-semibold text-xl text-gray-800">Katalog Kelas</h2>}>
            <Head title="Katalog Kelas" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {courses.map((course) => (
                            <div key={course.id} className="bg-white overflow-hidden shadow-sm sm:rounded-lg flex flex-col">
                                <div className="p-6 flex-grow">
                                    <h3 className="text-xl font-bold mb-2">{course.name}</h3>
                                    <p className="text-gray-600 mb-4 text-sm line-clamp-3">{course.description}</p>
                                    <div className="text-indigo-600 font-bold text-lg mb-2">
                                        {formatRupiah(course.price)}
                                    </div>
                                    <div className="text-xs text-gray-500 bg-gray-100 inline-block px-2 py-1 rounded">
                                        Masa Aktif: {course.duration_value ? `${course.duration_value} ${course.duration_unit}` : 'Selamanya'}
                                    </div>
                                </div>
                                <div className="p-6 bg-gray-50 border-t mt-auto">
                                    <Link 
                                        href={route('member.courses.checkout', course.id)}
                                        className="w-full block text-center bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 transition"
                                    >
                                        Beli Paket
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </MemberLayout>
    );
}