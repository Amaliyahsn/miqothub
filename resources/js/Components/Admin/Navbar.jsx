import { useState } from 'react';
import { Link } from '@inertiajs/react';
import { FiMenu, FiBell, FiSearch, FiChevronDown, FiLogOut, FiUser } from 'react-icons/fi';

export default function Navbar({ setIsSidebarOpen, user }) {
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    return (
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-30">
            
            {/* Bagian Kiri: Tombol Menu Mobile & Search */}
            <div className="flex items-center gap-4">
                <button 
                    onClick={() => setIsSidebarOpen(true)}
                    className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-600 transition-colors lg:hidden"
                >
                    <FiMenu className="w-5 h-5" />
                </button>

                <div className="hidden md:flex items-center bg-slate-100 rounded-full px-4 py-2 w-64 focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:bg-white transition-all">
                    <FiSearch className="w-4 h-4 text-slate-400" />
                    <input 
                        type="text" 
                        placeholder="Cari sesuatu..." 
                        className="bg-transparent border-none focus:ring-0 text-sm w-full py-1 text-slate-700 placeholder-slate-400"
                    />
                </div>
            </div>

            {/* Bagian Kanan: Notifikasi & Profil */}
            <div className="flex items-center gap-4">
                {/* Tombol Notifikasi */}
                <button className="relative p-2 rounded-full text-slate-500 hover:bg-slate-100 transition-colors">
                    <FiBell className="w-5 h-5" />
                    <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
                </button>

                <div className="h-8 w-px bg-slate-200 mx-2 hidden sm:block"></div>

                {/* Dropdown Profil */}
                <div className="relative">
                    <button 
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                        className="flex items-center gap-3 p-1 pr-3 rounded-full hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all"
                    >
                        <img 
                            src={user?.profile_photo_url || `https://ui-avatars.com/api/?name=${user?.name}&background=10b981&color=fff`} 
                            alt="Profile" 
                            className="w-9 h-9 rounded-full object-cover shadow-sm"
                        />
                        <div className="hidden sm:block text-left">
                            <p className="text-sm font-semibold text-slate-700 leading-none">{user?.name}</p>
                            <p className="text-xs text-slate-500 mt-1 capitalize">{user?.role}</p>
                        </div>
                        <FiChevronDown className="w-4 h-4 text-slate-400 hidden sm:block" />
                    </button>

                    {/* Menu Dropdown Profil */}
                    {isProfileOpen && (
                        <>
                            <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)}></div>
                            <div className="absolute right-0 mt-3 w-48 bg-white rounded-xl shadow-lg border border-slate-100 py-2 z-50 animate-fade-in-up">
                                <Link href={route('profile.edit')} className="flex items-center gap-2 px-4 py-2 text-sm text-slate-600 hover:bg-emerald-50 hover:text-emerald-600">
                                    <FiUser className="w-4 h-4" /> Profil Saya
                                </Link>
                                <div className="border-t border-slate-100 my-1"></div>
                                <Link href={route('logout')} method="post" as="button" className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                                    <FiLogOut className="w-4 h-4" /> Keluar
                                </Link>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}