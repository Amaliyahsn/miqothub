import { Head, Link } from '@inertiajs/react';

export default function Landing({ canLogin, canRegister }) {
    return (
        <>
            <Head title="Selamat Datang" />

            <div className="min-h-screen bg-slate-50 selection:bg-emerald-500 selection:text-white">
                {/* Navbar */}
                <nav className="absolute top-0 w-full z-10 px-6 py-4 md:px-12 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        {/* Ikon Logo Sederhana */}
                        <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                        </div>
                        <span className="text-xl font-bold text-slate-800 tracking-tight">Haji<span className="text-emerald-600">LMS</span></span>
                    </div>

                    {/* Tombol Navigasi Auth */}
                    <div className="flex items-center gap-4">
                        {canLogin && (
                            <>
                                <Link
                                    href={route('login')}
                                    className="font-medium text-slate-600 hover:text-emerald-600 transition duration-150"
                                >
                                    Masuk
                                </Link>
                                {canRegister && (
                                    <Link
                                        href={route('register')}
                                        className="px-5 py-2.5 font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-full shadow-lg shadow-emerald-500/30 transition-all hover:-translate-y-0.5"
                                    >
                                        Daftar Sekarang
                                    </Link>
                                )}
                            </>
                        )}
                    </div>
                </nav>

                {/* Hero Section */}
                <main className="relative flex items-center justify-center min-h-screen overflow-hidden">
                    {/* Background Ornamen Abstrak (Tailwind CSS) */}
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-200/50 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-200/40 rounded-full blur-3xl"></div>

                    <div className="relative z-10 px-6 max-w-5xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 font-semibold text-sm mb-8 animate-fade-in-up">
                            <span className="relative flex h-3 w-3">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                            </span>
                            Pendaftaran Gelombang 1 Dibuka
                        </div>
                        
                        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-8">
                            Platform Pelatihan <br className="hidden md:block"/>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-400">
                                Petugas Haji Profesional
                            </span>
                        </h1>
                        
                        <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                            Tingkatkan kompetensi dan pemahaman Anda melalui kelas interaktif, modul lengkap, dan video panduan yang disusun khusus untuk melayani para dhuyufurrahman.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                href={route('register')}
                                className="w-full sm:w-auto px-8 py-4 text-lg font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-full shadow-xl shadow-emerald-500/20 transition-all hover:scale-105"
                            >
                                Mulai Belajar Sekarang
                            </Link>
                            <a 
                                href="#fitur" 
                                className="w-full sm:w-auto px-8 py-4 text-lg font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-full transition-all"
                            >
                                Lihat Kurikulum
                            </a>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}