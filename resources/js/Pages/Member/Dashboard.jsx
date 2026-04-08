import { Link } from '@inertiajs/react';
import MemberLayout from '@/Layouts/MemberLayout'; 
import { FiBookOpen, FiPlayCircle, FiAward, FiShoppingBag, FiArrowRight } from 'react-icons/fi';

export default function Dashboard({ auth, myCourses = [] }) {
    const user = auth.user;

    return (
        <MemberLayout title="Dashboard Member">
            <div className="space-y-8">
                
                {/* 1. Banner Ucapan Selamat Datang (Hero Section) */}
                <div className="bg-gradient-to-r from-emerald-800 to-teal-600 rounded-3xl p-8 sm:p-10 text-white shadow-xl shadow-emerald-900/20 relative overflow-hidden animate-fade-in-up">
                    {/* Ornamen Background */}
                    <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
                    <div className="absolute bottom-0 right-20 -mb-4 w-24 h-24 bg-teal-300 opacity-20 rounded-full blur-xl"></div>
                    
                    <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6">
                        <img 
                            src={user.profile_photo_url || `https://ui-avatars.com/api/?name=${user.name}&background=10b981&color=fff`} 
                            alt="Profile" 
                            className="w-20 h-20 rounded-full border-4 border-white/20 shadow-lg object-cover"
                        />
                        <div className="text-center sm:text-left">
                            <h1 className="text-3xl font-extrabold tracking-tight mb-2">
                                Ahlan wa Sahlan, {user.name.split(' ')[0]}!
                            </h1>
                            <p className="text-emerald-100 text-lg max-w-xl">
                                "Sebaik-baik manusia adalah yang paling bermanfaat bagi manusia lainnya." Siap untuk belajar melayani Dhuyufurrahman hari ini?
                            </p>
                        </div>
                    </div>
                </div>

                {/* 2. Area Konten Utama */}
                <div className="flex flex-col lg:flex-row gap-8">
                    
                    {/* Kiri: Daftar Kelas Saya */}
                    <div className="lg:w-2/3 space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                                <FiBookOpen className="text-emerald-600" /> Kelas Aktif Saya
                            </h2>
                        </div>

                        {/* Logic: Jika belum punya kelas, tampilkan Empty State */}
                        {myCourses.length === 0 ? (
                            <div className="bg-white rounded-3xl p-10 text-center border border-slate-100 shadow-sm animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <FiShoppingBag className="w-10 h-10 text-emerald-300" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-800 mb-2">Anda Belum Memiliki Kelas</h3>
                                <p className="text-slate-500 mb-8 max-w-md mx-auto">
                                    Pilih paket pelatihan yang sesuai dengan minat dan kebutuhan Anda untuk memulai persiapan menjadi petugas haji yang profesional.
                                </p>
                                <Link 
                                    href={route('member.courses.index')} 
                                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full shadow-lg shadow-emerald-500/30 transition-all hover:-translate-y-0.5"
                                >
                                    Lihat Katalog Kelas <FiArrowRight />
                                </Link>
                            </div>
                        ) : (
                            /* Logic: Jika sudah punya kelas, tampilkan Card Kelas */
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {myCourses.map((course) => (
                                    <div key={course.id} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all group">
                                        <div className="h-32 bg-slate-100 relative">
                                            {/* Placeholder Gambar Kelas */}
                                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-teal-600/20 mix-blend-multiply"></div>
                                            <div className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-white text-emerald-700 shadow-sm">
                                                Terdaftar
                                            </div>
                                        </div>
                                        <div className="p-6">
                                            <h3 className="font-bold text-slate-800 text-lg mb-2 group-hover:text-emerald-600 transition-colors line-clamp-2">
                                                {course.name}
                                            </h3>
                                            {/* Progress Bar Dummy */}
                                            <div className="mt-4">
                                                <div className="flex justify-between text-xs mb-1.5 font-medium">
                                                    <span className="text-slate-500">Progress Belajar</span>
                                                    <span className="text-emerald-600">0%</span>
                                                </div>
                                                <div className="w-full bg-slate-100 rounded-full h-2">
                                                    <div className="bg-emerald-500 h-2 rounded-full w-0"></div>
                                                </div>
                                            </div>
                                            <button className="mt-6 w-full flex justify-center items-center gap-2 py-2.5 bg-slate-50 hover:bg-emerald-50 text-emerald-700 font-semibold rounded-xl transition-colors border border-emerald-100">
                                                <FiPlayCircle className="w-5 h-5" /> Mulai Belajar
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Kanan: Sidebar Info Member */}
                    <div className="lg:w-1/3 space-y-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        {/* Card Identitas Singkat */}
                        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                                <FiAward className="text-emerald-600" /> Informasi Akun
                            </h3>
                            <div className="space-y-4">
                                <div>
                                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Status Profil</p>
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                                        <span className="text-sm font-medium text-slate-700">Lengkap & Terverifikasi</span>
                                    </div>
                                </div>
                                <hr className="border-slate-50" />
                                <div>
                                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Nomor Telepon</p>
                                    <p className="text-sm font-medium text-slate-700">{user.phone || '-'}</p>
                                </div>
                                <hr className="border-slate-50" />
                                <div>
                                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Pekerjaan</p>
                                    <p className="text-sm font-medium text-slate-700">{user.occupation || '-'}</p>
                                </div>
                            </div>
                            <Link 
                                href={route('profile.edit')} 
                                className="mt-6 block text-center w-full py-2 text-sm font-medium text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors"
                            >
                                Edit Profil
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </MemberLayout>
    );
}