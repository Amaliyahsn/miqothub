import { useForm } from '@inertiajs/react';
import { useEffect } from 'react';
import Modal from '@/Components/Modal';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';

export default function CourseFormModal({ show, onClose, course = null }) {
    const isEdit = !!course;

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        name: '',
        description: '',
        price: '',
        duration_value: '',
        duration_unit: 'days', // Default satuan
    });

    // Isi data form jika sedang mode Edit
    useEffect(() => {
        if (show && course) {
            setData({
                name: course.name || '',
                description: course.description || '',
                price: course.price || '',
                duration_value: course.duration_value || '',
                duration_unit: course.duration_unit || 'days',
            });
        }
    }, [show, course]);

    const closeHandler = () => {
        reset();
        clearErrors();
        onClose();
    };

    const submit = (e) => {
        e.preventDefault();
        
        // Jika duration_value kosong, berarti akses "Selamanya" (Lifetime)
        const payload = { ...data };
        if (!payload.duration_value) {
            payload.duration_value = null;
            payload.duration_unit = null;
        }

        if (isEdit) {
            put(route('admin.courses.update', course.id), {
                data: payload,
                onSuccess: () => closeHandler(),
            });
        } else {
            post(route('admin.courses.store'), {
                data: payload,
                onSuccess: () => closeHandler(),
            });
        }
    };

    return (
        <Modal show={show} onClose={closeHandler}>
            <form onSubmit={submit} className="p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">
                    {isEdit ? 'Edit Kelas' : 'Tambah Kelas Baru'}
                </h2>

                {/* Nama Kelas */}
                <div className="mb-4">
                    <InputLabel htmlFor="name" value="Nama Kelas" />
                    <TextInput
                        id="name"
                        type="text"
                        className="mt-1 block w-full"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                    />
                    <InputError message={errors.name} className="mt-2" />
                </div>

                {/* Harga Kelas */}
                <div className="mb-4">
                    <InputLabel htmlFor="price" value="Harga (Rp)" />
                    <TextInput
                        id="price"
                        type="number"
                        className="mt-1 block w-full"
                        value={data.price}
                        onChange={(e) => setData('price', e.target.value)}
                        required
                    />
                    <InputError message={errors.price} className="mt-2" />
                </div>

                {/* Pengaturan Waktu Aktif */}
                <div className="mb-4 bg-gray-50 p-4 rounded-md border">
                    <h3 className="text-sm font-semibold text-gray-700 mb-2">Batas Waktu Aktif (Opsional)</h3>
                    <p className="text-xs text-gray-500 mb-3">Kosongkan angka jika kelas berlaku selamanya (Lifetime).</p>
                    
                    <div className="flex gap-4">
                        <div className="w-1/2">
                            <InputLabel htmlFor="duration_value" value="Angka Waktu" />
                            <TextInput
                                id="duration_value"
                                type="number"
                                className="mt-1 block w-full"
                                placeholder="Misal: 10"
                                value={data.duration_value}
                                onChange={(e) => setData('duration_value', e.target.value)}
                            />
                            <InputError message={errors.duration_value} className="mt-2" />
                        </div>

                        <div className="w-1/2">
                            <InputLabel htmlFor="duration_unit" value="Satuan Waktu" />
                            <select
                                id="duration_unit"
                                className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                value={data.duration_unit}
                                onChange={(e) => setData('duration_unit', e.target.value)}
                            >
                                <option value="minutes">Menit</option>
                                <option value="days">Hari</option>
                                <option value="months">Bulan</option>
                                <option value="years">Tahun</option>
                            </select>
                            <InputError message={errors.duration_unit} className="mt-2" />
                        </div>
                    </div>
                </div>

                {/* Tombol Aksi */}
                <div className="mt-6 flex justify-end">
                    <SecondaryButton onClick={closeHandler}>Batal</SecondaryButton>
                    <PrimaryButton className="ml-3" disabled={processing}>
                        {isEdit ? 'Simpan Perubahan' : 'Simpan Kelas'}
                    </PrimaryButton>
                </div>
            </form>
        </Modal>
    );
}