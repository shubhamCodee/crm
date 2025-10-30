import { useForm, usePage } from '@inertiajs/react';
import React, { ReactNode } from 'react';
import AdminLayout from '../../../Layouts/AdminLayout.js';

export default function Edit() {
    const { user } = usePage().props as any;

    const { data, setData, put, processing, errors } = useForm({
        name: user.name || '',
        email: user.email || '',
        role: user.role || 'user',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/admin/users/${user.id}`);
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#041C32] via-[#04293A] to-[#064663] px-4 text-white">
            <div className="w-full max-w-md transform rounded-2xl border border-[#ECB365]/20 bg-[#04293A]/80 p-8 shadow-2xl backdrop-blur-md transition duration-500 hover:scale-[1.02]">
                <h1 className="mb-8 text-center text-3xl font-bold tracking-wide text-[#ECB365]">Edit User</h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name */}
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-[#ECB365]">Name</label>
                        <input
                            type="text"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="w-full rounded-lg border border-[#ECB365]/30 bg-[#041C32]/70 px-4 py-2 text-white placeholder-gray-400 transition-all outline-none focus:ring-2 focus:ring-[#ECB365]"
                            placeholder="Enter full name"
                        />
                        {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-[#ECB365]">Email</label>
                        <input
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className="w-full rounded-lg border border-[#ECB365]/30 bg-[#041C32]/70 px-4 py-2 text-white placeholder-gray-400 transition-all outline-none focus:ring-2 focus:ring-[#ECB365]"
                            placeholder="Enter email address"
                        />
                        {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email}</p>}
                    </div>

                    {/* Role */}
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-[#ECB365]">Role</label>
                        <select
                            value={data.role}
                            onChange={(e) => setData('role', e.target.value)}
                            className="w-full rounded-lg border border-[#ECB365]/30 bg-[#041C32]/70 px-4 py-2 text-white transition-all outline-none focus:ring-2 focus:ring-[#ECB365]"
                        >
                            <option value="user" className="bg-[#041C32]">
                                User
                            </option>
                            <option value="admin" className="bg-[#041C32]">
                                Admin
                            </option>
                        </select>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="mt-4 w-full rounded-lg bg-[#ECB365] py-3 font-semibold text-[#041C32] shadow-md transition-all duration-300 hover:bg-[#FFD580] hover:shadow-[#ECB365]/50 disabled:opacity-70"
                    >
                        {processing ? 'Updating...' : 'Update User'}
                    </button>
                </form>
            </div>
        </div>
    );
}

Edit.layout = (page: ReactNode) => <AdminLayout>{page}</AdminLayout>;
