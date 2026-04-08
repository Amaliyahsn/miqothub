import { useEffect } from 'react';
import { useForm, router } from '@inertiajs/react'; // Tambahkan router
import { FiX, FiUploadCloud } from 'react-icons/fi';

export default function AdminFormModal({ isOpen, onClose, admin }) {
    const isEditing = !!admin;

    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        name: '',
        email: '',
        password: '',
        profile_photo: null, // Tambahkan state untuk foto
    });

    useEffect(() => {
        if (isOpen) {
            if (isEditing) {
                setData({
                    name: admin.name,
                    email: admin.email,
                    password: '',
                    profile_photo: null, // Reset foto saat buka edit
                });
            } else {
                reset();
            }
            clearErrors();
        }
    }, [isOpen, admin]);

    const submit = (e) => {
        e.preventDefault();
        
        if (isEditing) {
            // Trik Inertia: Gunakan POST dengan _method='put' untuk mengirim File Gambar
            router.post(route('admin.admins.update', admin.id), {
                _method: 'put',
                ...data
            }, {
                onSuccess: () => {
                    reset();
                    onClose();
                },
            });
        } else {
            post(route('admin.admins.store'), {
                onSuccess: () => {
                    reset();
                    onClose();
                },
            });
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" onClick={onClose}></div>

            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in-up">
                <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-slate-50/50">
                    <h2 className="text-xl font-bold text-slate-800">
                        {isEditing ? 'Edit Administrator' : 'Tambah Administrator Baru'}
                    </h2>
                    <button onClick={onClose} className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-full transition-colors">
                        <FiX className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={submit} className="p-6 space-y-4">
                    {/* Input Foto Profil */}
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Foto Profil <span className="text-slate-400 font-normal">(Opsional)</span></label>
                        <div className="flex items-center gap-4">
                            {/* Preview Foto */}
                            <img 
                                src={
                                    data.profile_photo 
                                        ? URL.createObjectURL(data.profile_photo) 
                                        : (isEditing && admin.profile_photo_url ? admin.profile_photo_url : `https://ui-avatars.com/api/?name=${data.name || 'A'}&background=10b981&color=fff`)
                                } 
                                alt="Preview" 
                                className="w-14 h-14 rounded-full object-cover border border-slate-200 shadow-sm"
                            />
                            <div className="flex-1 relative">
                                <input 
                                    type="file" 
                                    accept="image/png, image/jpeg, image/jpg"
                                    onChange={e => setData('profile_photo', e.target.files[0])}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                />
                                <div className="flex items-center justify-center gap-2 px-4 py-2 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50 text-slate-600 text-sm font-medium hover:border-emerald-500 hover:text-emerald-600 transition-colors cursor-pointer">
                                    <FiUploadCloud className="w-5 h-5" />
                                    <span>{data.profile_photo ? data.profile_photo.name : 'Pilih File Gambar'}</span>
                                </div>
                            </div>
                        </div>
                        {errors.profile_photo && <p className="text-red-500 text-xs mt-1.5">{errors.profile_photo}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Nama Lengkap</label>
                        <input 
                            type="text" 
                            value={data.name}
                            onChange={e => setData('name', e.target.value)}
                            className={`w-full rounded-xl text-sm transition-colors ${errors.name ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:border-emerald-500 focus:ring-emerald-500'}`}
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1.5">{errors.name}</p>}
                    </div>
                    
                    {/* ... (Input Email & Password tetap sama persis seperti sebelumnya) ... */}
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email</label>
                        <input 
                            type="email" 
                            value={data.email}
                            onChange={e => setData('email', e.target.value)}
                            className={`w-full rounded-xl text-sm transition-colors ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:border-emerald-500 focus:ring-emerald-500'}`}
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1.5">{errors.email}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                            Password {isEditing && <span className="text-xs font-normal text-slate-400">(Kosongkan jika tidak ubah)</span>}
                        </label>
                        <input 
                            type="password" 
                            value={data.password}
                            onChange={e => setData('password', e.target.value)}
                            className={`w-full rounded-xl text-sm transition-colors ${errors.password ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:border-emerald-500 focus:ring-emerald-500'}`}
                        />
                        {errors.password && <p className="text-red-500 text-xs mt-1.5">{errors.password}</p>}
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-6">
                        <button type="button" onClick={onClose} className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">
                            Batal
                        </button>
                        <button type="submit" disabled={processing} className="px-5 py-2.5 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 rounded-xl shadow-lg shadow-emerald-500/30 transition-all">
                            {processing ? 'Menyimpan...' : 'Simpan Data'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}