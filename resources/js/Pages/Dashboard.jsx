import AdminLayout from '@/Layouts/AdminLayout';

export default function Dashboard() {
    return (
        <AdminLayout title="Dashboard Admin">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
                <p className="text-slate-500 text-sm mt-1">Selamat datang di panel administrasi HajiLMS.</p>
            </div>

            {/* Contoh Widget Kotak Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 text-xl font-bold">
                        124
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Total Petugas</p>
                        <p className="text-2xl font-bold text-slate-800">Terdaftar</p>
                    </div>
                </div>
                {/* Tambahkan kotak info lainnya di sini... */}
            </div>
        </AdminLayout>
    );
}