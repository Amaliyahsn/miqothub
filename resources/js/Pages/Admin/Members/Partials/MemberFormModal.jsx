import { useEffect } from 'react';
import { useForm, router } from '@inertiajs/react';
import { FiX, FiUploadCloud, FiCheck } from 'react-icons/fi';

export default function MemberFormModal({ isOpen, onClose, member, courses }) {
    const isEditing = !!member;

    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        name: '',
        email: '',
        password: '',
        profile_photo: null,
        course_ids: [], // Array untuk menyimpan ID kelas yang dicentang
    });

    useEffect(() => {
        if (isOpen) {
            if (isEditing) {
                setData({
                    name: member.name,
                    email: member.email,
                    password: '',
                    profile_photo: null,
                    // Ekstrak ID dari objek courses bawaan member, lalu masukkan ke array
                    course_ids: member.courses ? member.courses.map(c => c.id) : [],
                });
            } else {
                reset();
            }
            clearErrors();
        }
    }, [isOpen, member]);

    // Fungsi custom untuk menangani klik pada checkbox
    const handleCheckboxChange = (courseId, isChecked) => {
        if (isChecked) {
            // Tambahkan ID ke array
            setData('course_ids', [...data.course_ids, courseId]);
        } else {
            // Hapus ID dari array
            setData('course_ids', data.course_ids.filter(id => id !== courseId));
        }
    };

    const submit = (e) => {
        e.preventDefault();
        
        if (isEditing) {
            router.post(route('admin.members.update', member.id), {
                _method: 'put',
                ...data
            }, {
                onSuccess: () => {
                    reset();
                    onClose();
                },
            });
        } else {
            post(route('admin.members.store'), {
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

            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh] animate-fade-in-up">
                <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-slate-50/50">
                    <h2 className="text-xl font-bold text-slate-800">
                        {isEditing ? 'Edit Data Member' : 'Pendaftaran Member Baru'}
                    </h2>
                    <button onClick={onClose} className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-full transition-colors">
                        <FiX className="w-5 h-5" />
                    </button>
                </div>

                <div className="overflow-y-auto custom-scrollbar p-6">
                    <form id="memberForm" onSubmit={submit} className="space-y-6">
                        
                        {/* Area 1: Data Diri (Grid 2 Kolom) */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Foto Profil <span className="text-slate-400 font-normal">(Opsional)</span></label>
                                <div className="flex items-center gap-4">
                                    <img 
                                        src={data.profile_photo ? URL.createObjectURL(data.profile_photo) : (isEditing && member.profile_photo_url ? member.profile_photo_url : `https://ui-avatars.com/api/?name=${data.name || 'A'}&background=10b981&color=fff`)} 
                                        alt="Preview" 
                                        className="w-14 h-14 rounded-full object-cover border border-slate-200 shadow-sm"
                                    />
                                    <div className="flex-1 relative">
                                        <input 
                                            type="file" 
                                            accept="image/*"
                                            onChange={e => setData('profile_photo', e.target.files[0])}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        />
                                        <div className="flex items-center justify-center gap-2 px-4 py-2 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50 text-slate-600 text-sm hover:border-emerald-500 hover:text-emerald-600 transition-colors">
                                            <FiUploadCloud className="w-5 h-5" />
                                            <span>{data.profile_photo ? data.profile_photo.name : 'Pilih Foto'}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Nama Lengkap</label>
                                <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} className={`w-full rounded-xl text-sm ${errors.name ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:ring-emerald-500'}`} />
                                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                            </div>
                            
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email</label>
                                <input type="email" value={data.email} onChange={e => setData('email', e.target.value)} className={`w-full rounded-xl text-sm ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:ring-emerald-500'}`} />
                                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                                    Password {isEditing && <span className="text-xs font-normal text-slate-400">(Kosongkan jika tidak diubah)</span>}
                                </label>
                                <input type="password" value={data.password} onChange={e => setData('password', e.target.value)} className={`w-full rounded-xl text-sm ${errors.password ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:ring-emerald-500'}`} />
                                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                            </div>
                        </div>

                        {/* Area 2: Pendaftaran Kelas (Checkboxes) */}
                        <div className="pt-4 border-t border-slate-100">
                            <label className="block text-base font-bold text-slate-800 mb-3">Pendaftaran Kelas <span className="text-red-500">*</span></label>
                            {errors.course_ids && <p className="text-red-500 text-xs mb-3 font-medium bg-red-50 p-2 rounded-lg border border-red-100">{errors.course_ids}</p>}
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {courses.map(course => {
                                    const isChecked = data.course_ids.includes(course.id);
                                    return (
                                        <label 
                                            key={course.id} 
                                            className={`relative flex items-start gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${isChecked ? 'border-emerald-500 bg-emerald-50/50' : 'border-slate-100 hover:border-slate-200 bg-white'}`}
                                        >
                                            <div className="flex items-center h-5">
                                                <input 
                                                    type="checkbox"
                                                    className="w-4 h-4 text-emerald-600 bg-slate-100 border-slate-300 rounded focus:ring-emerald-500 focus:ring-2"
                                                    checked={isChecked}
                                                    onChange={(e) => handleCheckboxChange(course.id, e.target.checked)}
                                                />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className={`text-sm font-bold ${isChecked ? 'text-emerald-800' : 'text-slate-700'}`}>
                                                    {course.name}
                                                </span>
                                                <span className="text-xs text-slate-500 line-clamp-2 mt-0.5">
                                                    {course.description}
                                                </span>
                                            </div>
                                        </label>
                                    );
                                })}
                            </div>
                        </div>
                    </form>
                </div>

                <div className="flex justify-end gap-3 p-6 border-t border-slate-100 bg-slate-50 mt-auto">
                    <button type="button" onClick={onClose} className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-200 rounded-xl transition-colors">
                        Batal
                    </button>
                    <button type="submit" form="memberForm" disabled={processing} className="px-5 py-2.5 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 rounded-xl shadow-lg shadow-emerald-500/30 transition-all flex items-center gap-2">
                        {processing ? 'Menyimpan...' : <><FiCheck /> Simpan Data</>}
                    </button>
                </div>
            </div>
        </div>
    );
}