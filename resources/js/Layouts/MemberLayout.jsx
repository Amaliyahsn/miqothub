import { useState } from 'react';
import { usePage, Head } from '@inertiajs/react';
import Sidebar from '@/Components/Member/Sidebar';
import Navbar from '@/Components/Member/Navbar';

export default function MemberLayout({ children, title }) {
    const { auth } = usePage().props;
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800 selection:bg-emerald-500 selection:text-white">
            {title && <Head title={title} />}

            <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <Navbar setIsSidebarOpen={setIsSidebarOpen} user={auth.user} />

                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50/50 p-6 md:p-8">
                    <div className="max-w-7xl mx-auto animate-fade-in-up">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}