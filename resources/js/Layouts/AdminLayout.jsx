import { useState } from 'react';
import { usePage, Head } from '@inertiajs/react';
import Sidebar from '@/Components/Admin/Sidebar';
import Navbar from '@/Components/Admin/Navbar';

export default function AdminLayout({ children, title }) {
    // Ambil data user dari props global Inertia
    const { auth } = usePage().props;
    
    // State untuk kontrol sidebar di tampilan mobile
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800 selection:bg-emerald-500 selection:text-white">
            {/* Title Dinamis untuk Tab Browser */}
            {title && <Head title={title} />}

            {/* Sidebar Component */}
            <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

            {/* Area Konten Utama */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                
                {/* Navbar Component */}
                <Navbar setIsSidebarOpen={setIsSidebarOpen} user={auth.user} />

                {/* Isi Konten Halaman */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50/50 p-6 md:p-8">
                    <div className="max-w-7xl mx-auto animate-fade-in-up">
                        {children}
                    </div>
                </main>
                
            </div>
        </div>
    );
}