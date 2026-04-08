import { useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <div className="min-h-screen flex flex-col sm:justify-center items-center pt-6 sm:pt-0 bg-slate-50 font-sans">
            <Head title="Masuk" />

            <div className="w-full flex min-h-screen">
                
                {/* Bagian Kiri - Form Login */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center items-center px-6 sm:px-12 bg-white relative z-10 shadow-2xl shadow-slate-200/50">
                    
                    {/* Tombol Kembali ke Beranda */}
                    <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 text-slate-500 hover:text-emerald-600 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                        <span className="font-medium text-sm">Kembali</span>
                    </Link>

                    <div className="w-full max-w-md">
                        {/* Header Form */}
                        <div className="mb-10 text-center lg:text-left">
                            <div className="flex items-center justify-center lg:justify-start gap-2 mb-6">
                                <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                    </svg>
                                </div>
                                <span className="text-2xl font-bold text-slate-800 tracking-tight">Haji<span className="text-emerald-600">LMS</span></span>
                            </div>
                            <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Selamat Datang Kembali</h2>
                            <p className="text-slate-500">Silakan masuk ke akun Anda untuk melanjutkan kelas.</p>
                        </div>

                        {status && <div className="mb-4 font-medium text-sm text-green-600">{status}</div>}

                        {/* Form */}
                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                                    Alamat Email
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:border-emerald-500 focus:ring-emerald-500'} bg-slate-50 focus:bg-white transition-all shadow-sm outline-none ring-1 ring-transparent focus:ring-2`}
                                    autoComplete="username"
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="nama@email.com"
                                />
                                {errors.email && <p className="mt-2 text-sm text-red-600">{errors.email}</p>}
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-semibold text-slate-700 mb-2">
                                    Kata Sandi
                                </label>
                                <input
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={data.password}
                                    className={`w-full px-4 py-3 rounded-xl border ${errors.password ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:border-emerald-500 focus:ring-emerald-500'} bg-slate-50 focus:bg-white transition-all shadow-sm outline-none ring-1 ring-transparent focus:ring-2`}
                                    autoComplete="current-password"
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder="••••••••"
                                />
                                {errors.password && <p className="mt-2 text-sm text-red-600">{errors.password}</p>}
                            </div>

                            <div className="flex items-center justify-between">
                                <label className="flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name="remember"
                                        checked={data.remember}
                                        onChange={(e) => setData('remember', e.target.checked)}
                                        className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                                    />
                                    <span className="ml-2 text-sm text-slate-600">Ingat saya</span>
                                </label>

                                {canResetPassword && (
                                    <Link
                                        href={route('password.request')}
                                        className="text-sm font-medium text-emerald-600 hover:text-emerald-500 hover:underline transition-colors"
                                    >
                                        Lupa kata sandi?
                                    </Link>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className={`w-full py-3.5 px-4 rounded-xl text-white font-bold text-lg shadow-lg shadow-emerald-500/30 transition-all ${processing ? 'bg-emerald-400 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700 hover:-translate-y-0.5'}`}
                            >
                                {processing ? 'Memproses...' : 'Masuk'}
                            </button>
                        </form>

                        <div className="mt-8 text-center text-sm text-slate-600">
                            Belum punya akun?{' '}
                            <Link href={route('register')} className="font-bold text-emerald-600 hover:text-emerald-700 hover:underline">
                                Daftar sekarang
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Bagian Kanan - Visual/Gambar (Hanya tampil di layar Desktop) */}
                <div className="hidden lg:flex lg:w-1/2 relative bg-emerald-900 items-center justify-center overflow-hidden">
                    {/* Background Image - Menggunakan gambar Ka'bah dari Unsplash sebagai placeholder */}
                    <div 
                        className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay"
                        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1565552643983-6598379f82d1?q=80&w=2000&auto=format&fit=crop')" }}
                    ></div>
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-900 via-emerald-800/80 to-transparent"></div>

                    {/* Content di atas gambar */}
                    <div className="relative z-10 p-12 max-w-lg text-white">
                        <span className="inline-block py-1 px-3 rounded-full bg-emerald-500/30 border border-emerald-400/50 text-emerald-100 text-xs font-bold tracking-wider uppercase mb-6 backdrop-blur-sm">
                            Petugas Haji Indonesia
                        </span>
                        <h2 className="text-4xl font-bold mb-6 leading-tight">
                            "Mabrur Bersama, Melayani Sepenuh Hati."
                        </h2>
                        <p className="text-emerald-100/80 text-lg leading-relaxed">
                            Akses materi pelatihan, panduan manasik, dan regulasi terbaru di mana saja dan kapan saja. Siapkan diri Anda untuk memberikan pelayanan terbaik bagi dhuyufurrahman.
                        </p>
                    </div>

                    {/* Ornamen Geometris */}
                    <div className="absolute -bottom-24 -right-24 w-96 h-96 border-[40px] border-emerald-500/20 rounded-full blur-2xl"></div>
                    <div className="absolute -top-24 -left-24 w-72 h-72 border-[30px] border-teal-500/20 rounded-full blur-xl"></div>
                </div>
                
            </div>
        </div>
    );
}