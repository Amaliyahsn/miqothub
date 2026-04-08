import { Link, usePage } from '@inertiajs/react';
import { 
    FiHome, 
    FiBookOpen, 
    FiShoppingBag, 
    FiCreditCard, 
    FiUser, 
    FiX 
} from 'react-icons/fi';

export default function Sidebar({ isOpen, setIsOpen }) {
    const { auth } = usePage().props;
    const user = auth?.user;

    // Daftar Menu Khusus Member
    const menus = [
        { 
            name: 'Dashboard', 
            href: route('dashboard'), 
            icon: FiHome, 
            active: route().current('dashboard') 
        },
        { 
            name: 'Katalog Kelas', 
            href: route('member.courses.index'), // Nanti kita ganti ke route('member.courses.index')
            icon: FiShoppingBag, 
            active: false 
        },
        { 
            name: 'Kelas Saya', 
            href: '#', 
            icon: FiBookOpen, 
            active: false 
        },
        { 
            name: 'Riwayat Transaksi', 
            href: '#', 
            icon: FiCreditCard, 
            active: false 
        },
        { 
            name: 'Profil Saya', 
            href: route('profile.edit'), 
            icon: FiUser, 
            active: route().current('profile.edit') 
        },
    ];

    return (
        <>
            {/* Overlay Mobile */}
            {isOpen && (
                <div 
                    className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden transition-opacity"
                    onClick={() => setIsOpen(false)}
                ></div>
            )}

            <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-100 flex flex-col transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'} shadow-2xl lg:shadow-none`}>
                
                {/* Header / Logo */}
                <div className="flex items-center justify-between h-20 px-6 border-b border-slate-100">
                    <Link href={route('dashboard')} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                        <img src="/assets/images/logohaji.png" alt="Logo" className="h-10 w-auto object-contain" />
                        <span className="text-xl font-extrabold tracking-tight text-slate-800">
                            Haji<span className="text-emerald-600">LMS</span>
                        </span>
                    </Link>
                    <button onClick={() => setIsOpen(false)} className="lg:hidden p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg">
                        <FiX className="w-5 h-5" />
                    </button>
                </div>

                {/* Menu Navigasi */}
                <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto custom-scrollbar">
                    <p className="px-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-4">Area Belajar</p>
                    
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
                            <menu.icon className={`w-5 h-5 transition-colors ${menu.active ? 'text-emerald-600' : 'text-slate-400 group-hover:text-emerald-600'}`} />
                            <span className="text-sm">{menu.name}</span>
                        </Link>
                    ))}
                </nav>

                {/* Info Akun Bawah */}
                <div className="p-4 border-t border-slate-100 mt-auto bg-slate-50">
                    <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-slate-200 shadow-sm">
                        <img 
                            src={user?.profile_photo_url || `https://ui-avatars.com/api/?name=${user?.name}&background=10b981&color=fff`} 
                            alt={user?.name} 
                            className="w-10 h-10 rounded-full object-cover shadow-sm border-2 border-white"
                        />
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-slate-700 truncate">{user?.name}</p>
                            <span className="inline-flex items-center gap-1 mt-0.5 px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 text-emerald-700 uppercase tracking-wider">
                                Calon Petugas
                            </span>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}