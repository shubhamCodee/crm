import { Link, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import AdminLayout from '../../../Layouts/AdminLayout.js';

export default function Index() {
    const { users } = usePage().props as any;

    return (
        <div className="min-h-screen bg-[#041C32] px-8 py-12 font-sans text-[#ECB365]">
            <motion.div initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mx-auto max-w-7xl">
                {/* Header */}
                <div className="mb-10 flex flex-col items-center justify-between sm:flex-row">
                    <h1 className="text-4xl font-extrabold tracking-wide">👥 All Users</h1>
                    <Link
                        href={'/admin/users/create'}
                        className="mt-4 rounded-xl bg-[#ECB365] px-6 py-3 font-semibold text-[#041C32] shadow-md transition-all hover:bg-[#d6a84e] sm:mt-0"
                    >
                        + Add New User
                    </Link>
                </div>

                {/* Table */}
                <div className="overflow-x-auto rounded-2xl border border-[#064663]/50 bg-[#04293A] shadow-xl backdrop-blur-sm">
                    <table className="min-w-full border-collapse text-left">
                        <thead>
                            <tr className="bg-[#064663] text-sm tracking-wider text-[#ECB365] uppercase">
                                <th className="border-b border-[#041C32] px-6 py-4">ID</th>
                                <th className="border-b border-[#041C32] px-6 py-4">Name</th>
                                <th className="border-b border-[#041C32] px-6 py-4">Email</th>
                                <th className="border-b border-[#041C32] px-6 py-4">Role</th>
                                <th className="border-b border-[#041C32] px-6 py-4 text-center">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.length > 0 ? (
                                users.map((user: any, i: number) => (
                                    <motion.tr
                                        key={user.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="transition-colors hover:bg-[#064663]/40"
                                    >
                                        <td className="border-b border-[#041C32]/60 px-6 py-3">{user.id}</td>
                                        <td className="border-b border-[#041C32]/60 px-6 py-3 font-semibold">{user.name}</td>
                                        <td className="border-b border-[#041C32]/60 px-6 py-3 text-[#ECB365]/90">{user.email}</td>
                                        <td className="border-b border-[#041C32]/60 px-6 py-3">
                                            <span
                                                className={`rounded-full px-3 py-1 text-sm font-semibold ${
                                                    user.role === 'admin' ? 'bg-[#ECB365]/25 text-[#ECB365]' : 'bg-[#064663]/40 text-[#ECB365]/90'
                                                }`}
                                            >
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="space-x-4 border-b border-[#041C32]/60 px-6 py-3 text-center">
                                            <Link href={`/admin/users/${user.id}/edit`} className="font-semibold text-[#ECB365] hover:text-white">
                                                Edit
                                            </Link>
                                            <Link
                                                href={`/admin/users/${user.id}`}
                                                method="delete"
                                                as="button"
                                                className="font-semibold text-red-400 hover:text-red-300"
                                            >
                                                Delete
                                            </Link>
                                        </td>
                                    </motion.tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="py-10 text-center text-lg text-[#ECB365]/80">
                                        No users found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </div>
    );
}

Index.layout = (page: ReactNode) => <AdminLayout>{page}</AdminLayout>;
