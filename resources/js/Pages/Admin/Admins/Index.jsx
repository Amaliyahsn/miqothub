import { useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiShield } from 'react-icons/fi';

// Import Partials yang sudah dibuat
import AdminFormModal from './Partials/AdminFormModal';
import DeleteConfirmModal from './Partials/DeleteConfirmModal';

export default function Index({ admins }) {
    // State untuk kontrol Modal
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    
    // State untuk menyimpan data admin yang sedang dipilih (untuk Edit / Delete)
    const [selectedAdmin, setSelectedAdmin] = useState(null);

    // Fungsi Trigger Buka Modal
    const openAddModal = () => {
        setSelectedAdmin(null); // Null berarti mode Tambah
        setIsFormOpen(true);
    };

    const openEditModal = (admin) => {
        setSelectedAdmin(admin); // Mengisi data berarti mode Edit
        setIsFormOpen(true);
    };

    const openDeleteModal = (admin) => {
        setSelectedAdmin(admin);
        setIsDeleteOpen(true);
    };

    return (
        <AdminLayout title="Manajemen Admin">
            {/* Header Area */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                        <FiShield className="text-emerald-600" /> Manajemen Admin
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">Kelola hak akses administrator sistem HajiLMS.</p>
                </div>
                <button 
                    onClick={openAddModal}
                    className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-lg shadow-emerald-600/30 transition-all text-sm font-semibold hover:-translate-y-0.5"
                >
                    <FiPlus className="w-4 h-4" /> Tambah Admin
                </button>
            </div>

            {/* Tabel Data */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div className="relative">
                        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input 
                            type="text" 
                            placeholder="Cari admin..." 
                            className="pl-9 pr-4 py-2 border-slate-200 rounded-xl text-sm focus:border-emerald-500 focus:ring-emerald-500 w-64 bg-white"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                                <th className="px-6 py-4 font-semibold">User / Admin</th>
                                <th className="px-6 py-4 font-semibold">Email</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 font-semibold text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {admins.map((admin) => (
                                <tr key={admin.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <img 
                                                src={admin.profile_photo_url || `https://ui-avatars.com/api/?name=${admin.name}&background=10b981&color=fff`} 
                                                alt={admin.name} 
                                                className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
                                            />
                                            <div>
                                                <p className="font-bold text-slate-800">{admin.name}</p>
                                                <p className="text-xs text-slate-500 mt-0.5">Bergabung {new Date(admin.created_at).toLocaleDateString('id-ID')}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-medium text-slate-600">
                                        {admin.email}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-50 text-emerald-600 border border-emerald-100">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                            Aktif
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                                            {/* Tombol Edit */}
                                            <button 
                                                onClick={() => openEditModal(admin)}
                                                className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors tooltip"
                                                title="Edit Admin"
                                            >
                                                <FiEdit2 className="w-4 h-4" />
                                            </button>
                                            {/* Tombol Delete */}
                                            <button 
                                                onClick={() => openDeleteModal(admin)}
                                                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors tooltip"
                                                title="Hapus Admin"
                                            >
                                                <FiTrash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Render Modals */}
            <AdminFormModal 
                isOpen={isFormOpen} 
                onClose={() => setIsFormOpen(false)} 
                admin={selectedAdmin} 
            />

            <DeleteConfirmModal 
                isOpen={isDeleteOpen} 
                onClose={() => setIsDeleteOpen(false)} 
                admin={selectedAdmin} 
            />

        </AdminLayout>
    );
}