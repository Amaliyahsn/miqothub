import { useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiUsers, FiBook } from 'react-icons/fi';

import MemberFormModal from './Partials/MemberFormModal';
import MemberDeleteModal from './Partials/MemberDeleteModal';

export default function Index({ members, courses }) {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [selectedMember, setSelectedMember] = useState(null);

    const openAddModal = () => {
        setSelectedMember(null);
        setIsFormOpen(true);
    };

    const openEditModal = (member) => {
        setSelectedMember(member);
        setIsFormOpen(true);
    };

    const openDeleteModal = (member) => {
        setSelectedMember(member);
        setIsDeleteOpen(true);
    };

    return (
        <AdminLayout title="Manajemen Member">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                        <FiUsers className="text-emerald-600" /> Manajemen Member
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">Kelola data calon petugas haji dan pendaftaran kelas mereka.</p>
                </div>
                <button 
                    onClick={openAddModal}
                    className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-lg shadow-emerald-600/30 transition-all text-sm font-semibold hover:-translate-y-0.5"
                >
                    <FiPlus className="w-4 h-4" /> Tambah Member
                </button>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div className="relative">
                        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input 
                            type="text" 
                            placeholder="Cari member..." 
                            className="pl-9 pr-4 py-2 border-slate-200 rounded-xl text-sm focus:border-emerald-500 focus:ring-emerald-500 w-64 bg-white"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                                <th className="px-6 py-4 font-semibold">Nama & Email</th>
                                <th className="px-6 py-4 font-semibold">Kelas yang Diikuti</th>
                                <th className="px-6 py-4 font-semibold text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {members.map((member) => (
                                <tr key={member.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <img 
                                                src={member.profile_photo_url || `https://ui-avatars.com/api/?name=${member.name}&background=10b981&color=fff`} 
                                                alt={member.name} 
                                                className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
                                            />
                                            <div>
                                                <p className="font-bold text-slate-800">{member.name}</p>
                                                <p className="text-xs text-slate-500 mt-0.5">{member.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        {/* Render Label Kelas (Badges) */}
                                        <div className="flex flex-wrap gap-1.5">
                                            {member.courses && member.courses.length > 0 ? (
                                                member.courses.map(course => (
                                                    <span key={course.id} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100">
                                                        <FiBook className="w-3 h-3 opacity-70" />
                                                        {course.name}
                                                    </span>
                                                ))
                                            ) : (
                                                <span className="text-xs text-slate-400 italic">Belum ada kelas</span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                                            <button 
                                                onClick={() => openEditModal(member)}
                                                className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors tooltip"
                                            >
                                                <FiEdit2 className="w-4 h-4" />
                                            </button>
                                            <button 
                                                onClick={() => openDeleteModal(member)}
                                                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors tooltip"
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

            <MemberFormModal 
                isOpen={isFormOpen} 
                onClose={() => setIsFormOpen(false)} 
                member={selectedMember} 
                courses={courses} // Kirim data master kelas ke modal
            />

            <MemberDeleteModal 
                isOpen={isDeleteOpen} 
                onClose={() => setIsDeleteOpen(false)} 
                member={selectedMember} 
            />
        </AdminLayout>
    );
}