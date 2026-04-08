import { Head, useForm } from '@inertiajs/react';
import { FiUser, FiMapPin, FiPhone, FiBriefcase } from 'react-icons/fi';

export default function CompleteProfile({ flash }) {
    const { data, setData, post, processing, errors } = useForm({
        phone: '',
        gender: '',
        occupation: '',
        address: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('member.profile.update'));
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
            <Head title="Lengkapi Profil" />

            <div className="sm:mx-auto sm:w-full sm:max-w-md text-center mb-8 animate-fade-in-up">
                <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                    <FiUser className="w-8 h-8 text-emerald-600" />
                </div>
                <h2 className="text-3xl font-extrabold text-slate-900">
                    Lengkapi Data Diri
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                    Satu langkah lagi! Mohon lengkapi identitas Anda sebelum mulai memilih paket kelas pelatihan.
                </p>
            </div>

            <div className="sm:mx-auto sm:w-full sm:max-w-xl animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <div className="bg-white py-8 px-4 shadow-xl shadow-slate-200/50 sm:rounded-2xl sm:px-10 border border-slate-100">
                    
                    {/* Pesan Peringatan (Flash Message) */}
                    {flash?.warning && (
                        <div className="mb-6 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
                            <p className="text-sm text-yellow-700 font-medium">{flash.warning}</p>
                        </div>
                    )}

                    <form onSubmit={submit} className="space-y-6">
                        {/* Grid untuk No HP dan Jenis Kelamin */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Nomor Telepon / WA</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <FiPhone className="text-slate-400" />
                                    </div>
                                    <input 
                                        type="tel" 
                                        value={data.phone}
                                        onChange={e => setData('phone', e.target.value)}
                                        className={`pl-10 w-full rounded-xl border ${errors.phone ? 'border-red-500' : 'border-slate-200'} focus:border-emerald-500 focus:ring-emerald-500`}
                                        placeholder="08123456789"
                                    />
                                </div>
                                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Jenis Kelamin</label>
                                <select 
                                    value={data.gender}
                                    onChange={e => setData('gender', e.target.value)}
                                    className={`w-full rounded-xl border ${errors.gender ? 'border-red-500' : 'border-slate-200'} focus:border-emerald-500 focus:ring-emerald-500`}
                                >
                                    <option value="" disabled>Pilih Gender...</option>
                                    <option value="L">Laki-laki</option>
                                    <option value="P">Perempuan</option>
                                </select>
                                {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender}</p>}
                            </div>
                        </div>

                        {/* Pekerjaan */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Pekerjaan Saat Ini</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <FiBriefcase className="text-slate-400" />
                                </div>
                                <input 
                                    type="text" 
                                    value={data.occupation}
                                    onChange={e => setData('occupation', e.target.value)}
                                    className={`pl-10 w-full rounded-xl border ${errors.occupation ? 'border-red-500' : 'border-slate-200'} focus:border-emerald-500 focus:ring-emerald-500`}
                                    placeholder="Contoh: PNS, Dokter, Wiraswasta"
                                />
                            </div>
                            {errors.occupation && <p className="text-red-500 text-xs mt-1">{errors.occupation}</p>}
                        </div>

                        {/* Alamat Lengkap */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Alamat Lengkap</label>
                            <div className="relative">
                                <div className="absolute top-3 left-3 pointer-events-none">
                                    <FiMapPin className="text-slate-400" />
                                </div>
                                <textarea 
                                    rows="3"
                                    value={data.address}
                                    onChange={e => setData('address', e.target.value)}
                                    className={`pl-10 w-full rounded-xl border ${errors.address ? 'border-red-500' : 'border-slate-200'} focus:border-emerald-500 focus:ring-emerald-500`}
                                    placeholder="Masukkan nama jalan, RT/RW, desa, kecamatan..."
                                ></textarea>
                            </div>
                            {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                        </div>

                        <div className="pt-4">
                            <button 
                                type="submit" 
                                disabled={processing}
                                className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg shadow-emerald-500/30 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 hover:-translate-y-0.5 transition-all disabled:opacity-50"
                            >
                                {processing ? 'Menyimpan Data...' : 'Simpan & Lanjutkan ke Dashboard'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}