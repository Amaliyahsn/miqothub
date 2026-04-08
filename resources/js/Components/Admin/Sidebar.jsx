import { Link, usePage } from '@inertiajs/react';
import { 
    FiHome, 
    FiUsers, 
    FiShield, 
    FiBookOpen, 
    FiSettings, 
    FiX 
} from 'react-icons/fi';

export default function Sidebar({ isOpen, setIsOpen }) {
    // Mengambil data user yang sedang login dari global props Inertia
    const { auth } = usePage().props;
    const user = auth?.user;

    // Daftar Menu Navigasi
    // Catatan: Pastikan route() di bawah ini sudah terdaftar di web.php Anda. 
    // Jika ada rute yang belum dibuat, Anda bisa menggantinya sementara dengan '#'
    const menus = [
        { 
            name: 'Dashboard', 
            href: route('admin.dashboard'), 
            icon: FiHome, 
            active: route().current('admin.dashboard') 
        },
        { 
            name: 'Manajemen Member', 
            href: route('admin.members.index'), 
            icon: FiUsers, 
            active: route().current('admin.members.*') 
        },
        { 
            name: 'Manajemen Admin', 
            href: route('admin.admins.index'), 
            icon: FiShield, 
            active: route().current('admin.admins.*') 
        },
        { 
            name: 'Kelas & Materi', 
            href: route('admin.courses.index'), // Ganti dengan route kelas jika sudah dibuat
            icon: FiBookOpen, 
            active: route().current('admin.courses.*') 
        },
        { 
            name: 'Pengaturan', 
            href: '#', // Ganti dengan route pengaturan jika sudah dibuat
            icon: FiSettings, 
            active: false 
        },
    ];

    return (
        <>
            {/* Overlay Gelap: Hanya muncul di versi Mobile (HP) ketika sidebar dibuka */}
            {isOpen && (
                <div 
                    className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden transition-opacity"
                    onClick={() => setIsOpen(false)}
                ></div>
            )}

            {/* Container Utama Sidebar */}
            <aside 
                className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-100 flex flex-col transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'} shadow-2xl lg:shadow-none`}
            >
                {/* 1. Bagian Header / Logo */}
                <div className="flex items-center justify-between h-20 px-6 border-b border-slate-100">
                    <Link href={route('admin.dashboard')} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                        {/* Memanggil logo dari folder public */}
                        <img 
                            src="/assets/images/logohaji.png" 
                            alt="Logo Haji LMS" 
                            className="h-10 w-auto object-contain" 
                        />
                        <span className="text-xl font-extrabold tracking-tight text-slate-800">
                            Haji<span className="text-emerald-600">Admin</span>
                        </span>
                    </Link>

                    {/* Tombol Close (Silang) khusus untuk tampilan Mobile */}
                    <button 
                        onClick={() => setIsOpen(false)} 
                        className="lg:hidden p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                </div>

                {/* 2. Bagian Menu Navigasi Tengah */}
                <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto custom-scrollbar">
                    <p className="px-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-4">
                        Menu Utama
                    </p>
                    
                    {menus.map((menu, index) => (
                        <Link
                            key={index}
                            href={menu.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                                menu.active 
                                ? 'bg-emerald-50 text-emerald-700 font-semibold shadow-sm border border-emerald-100/50' 
                                : 'text-slate-600 hover:bg-slate-50 hover:text-emerald-600'
                            }`}
                        >
                            <menu.icon 
                                className={`w-5 h-5 transition-colors ${
                                    menu.active ? 'text-emerald-600' : 'text-slate-400 group-hover:text-emerald-600'
                                }`} 
                            />
                            <span className="text-sm">{menu.name}</span>
                        </Link>
                    ))}
                </nav>

                {/* 3. Bagian Footer / Info Admin yang Login */}
                <div className="p-4 border-t border-slate-100 mt-auto bg-white">
                    <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-50 border border-slate-100 hover:bg-slate-100 transition-colors cursor-pointer">
                        <img 
                            src={user?.profile_photo_url || `https://ui-avatars.com/api/?name=${user?.name || 'Admin'}&background=10b981&color=fff`} 
                            alt={user?.name || 'Profile'} 
                            className="w-10 h-10 rounded-full object-cover shadow-sm border-2 border-white"
                        />
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-slate-700 truncate leading-tight">
                                {user?.name || 'Administrator'}
                            </p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                <p className="text-[11px] font-medium text-emerald-600 uppercase tracking-wider">
                                    {user?.role || 'Admin'}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}