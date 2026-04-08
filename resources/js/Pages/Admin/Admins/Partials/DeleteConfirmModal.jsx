import { router } from '@inertiajs/react';
import { FiAlertTriangle, FiX } from 'react-icons/fi';
import { useState } from 'react';

export default function DeleteConfirmModal({ isOpen, onClose, admin }) {
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = () => {
        setIsDeleting(true);
        router.delete(route('admin.admins.destroy', admin.id), {
            onSuccess: () => {
                setIsDeleting(false);
                onClose();
            },
            onError: () => setIsDeleting(false)
        });
    };

    if (!isOpen || !admin) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose}></div>

            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center animate-fade-in-up">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FiAlertTriangle className="w-8 h-8 text-red-600" />
                </div>
                
                <h3 className="text-xl font-bold text-slate-800 mb-2">Hapus Administrator?</h3>
                <p className="text-slate-500 text-sm mb-6">
                    Apakah Anda yakin ingin menghapus <strong>{admin.name}</strong>? Tindakan ini tidak dapat dibatalkan dan semua hak aksesnya akan dicabut.
                </p>

                <div className="flex gap-3 w-full">
                    <button 
                        onClick={onClose}
                        disabled={isDeleting}
                        className="flex-1 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold rounded-xl transition-colors"
                    >
                        Batal
                    </button>
                    <button 
                        onClick={handleDelete}
                        disabled={isDeleting}
                        className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white text-sm font-semibold rounded-xl shadow-lg shadow-red-600/30 transition-all"
                    >
                        {isDeleting ? 'Menghapus...' : 'Ya, Hapus!'}
                    </button>
                </div>
            </div>
        </div>
    );
}