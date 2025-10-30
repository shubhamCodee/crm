import { useForm } from '@inertiajs/react';
import React, { ChangeEvent, ReactNode, useEffect, useState } from 'react';
import AdminLayout from '../../../Layouts/AdminLayout.js';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        role: 'user',
        profile_picture: null as File | null,
    });
    const [preview, setPreview] = useState<string | null>(null);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post('/admin/users');
    }

    function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setData('profile_picture', file);
        }
    }

    useEffect(() => {
        if (data.profile_picture) {
            const previewUrl = URL.createObjectURL(data.profile_picture);
            setPreview(previewUrl);
            return () => {
                URL.revokeObjectURL(previewUrl);
            };
        } else {
            setPreview(null);
        }
    }, [data.profile_picture]);

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#041C32] via-[#04293A] to-[#064663] text-white">
            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-lg transition-transform duration-500 hover:scale-[1.02]">
                <h1 className="mb-8 text-center text-3xl font-extrabold tracking-wide text-[#ECB365]">Create New User</h1>
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="mt-6 text-center">
                        {/* Profile Picture */}
                        {/* The Image Preview */}
                        {preview && (
                            <img
                                src={preview}
                                alt="Profile Preview"
                                className="mx-auto mb-4 h-32 w-32 rounded-full border-4 border-[#064663] object-cover"
                            />
                        )}
                        {!preview && (
                            <div className="mx-auto mb-4 flex h-32 w-32 items-center justify-center rounded-full border-4 border-[#064663] bg-[#041C32]">
                                <span className="text-gray-500">Preview</span>
                            </div>
                        )}

                        {/* The File Input */}
                        <label
                            htmlFor="profile_picture"
                            className="hover:bg-opacity-90 inline-block cursor-pointer rounded-lg bg-[#ECB365] px-4 py-2 font-bold text-[#041C32] transition"
                        >
                            Choose a Picture
                        </label>
                        <input
                            id="profile_picture"
                            type="file"
                            className="hidden" // We hide the ugly default input
                            onChange={handleFileChange}
                        />
                        {errors.profile_picture && <p className="mt-2 text-sm text-red-500">{errors.profile_picture}</p>}
                    </div>
                    {/* Name */}
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-[#ECB365]">Name</label>
                        <input
                            type="text"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="w-full rounded-lg border border-[#ECB365]/30 bg-[#041C32]/60 p-3 text-white placeholder-gray-400 transition focus:ring-2 focus:ring-[#ECB365] focus:outline-none"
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
                            className="w-full rounded-lg border border-[#ECB365]/30 bg-[#041C32]/60 p-3 text-white placeholder-gray-400 transition focus:ring-2 focus:ring-[#ECB365] focus:outline-none"
                            placeholder="Enter email address"
                        />
                        {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email}</p>}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-[#ECB365]">Password</label>
                        <input
                            type="password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className="w-full rounded-lg border border-[#ECB365]/30 bg-[#041C32]/60 p-3 text-white placeholder-gray-400 transition focus:ring-2 focus:ring-[#ECB365] focus:outline-none"
                            placeholder="Enter password"
                        />
                        {errors.password && <p className="mt-1 text-sm text-red-400">{errors.password}</p>}
                    </div>

                    {/* Role */}
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-[#ECB365]">Role</label>
                        <select
                            value={data.role}
                            onChange={(e) => setData('role', e.target.value)}
                            className="w-full rounded-lg border border-[#ECB365]/30 bg-[#041C32]/60 p-3 text-white transition focus:ring-2 focus:ring-[#ECB365] focus:outline-none"
                        >
                            <option selected value="user" className="bg-[#041C32]">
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
                        className="mt-4 w-full rounded-lg bg-[#ECB365] py-3 font-bold text-[#041C32] shadow-lg transition-all duration-300 hover:bg-[#FFD580] hover:shadow-[#ECB365]/50 disabled:opacity-70"
                    >
                        {processing ? 'Saving...' : 'Save User'}
                    </button>
                </form>
            </div>
        </div>
    );
}

Create.layout = (page: ReactNode) => <AdminLayout>{page}</AdminLayout>;
