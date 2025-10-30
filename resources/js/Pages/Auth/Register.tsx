import { Link, useForm } from '@inertiajs/react';
import { ChangeEvent, FormEvent } from 'react';

export default function Register() {
    const { data, setData, post } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        setData(e.target.name as 'name' | 'email' | 'password' | 'password_confirmation', e.target.value);
    }

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        post('/register');
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#041C32] px-4">
            <div className="w-full max-w-md rounded-2xl border border-[#064663]/40 bg-[#04293A] p-8 shadow-2xl">
                <h2 className="mb-6 text-center text-3xl font-bold text-[#ECB365]">Create Your Account</h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-[#ECB365]">Name</label>
                        <input
                            type="text"
                            name="name"
                            value={data.name}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-[#064663] bg-[#041C32] px-4 py-2 text-[#DFE0DF] placeholder-gray-400 transition focus:ring-2 focus:ring-[#ECB365]/70 focus:outline-none"
                            placeholder="Enter your name"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-semibold text-[#ECB365]">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={data.email}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-[#064663] bg-[#041C32] px-4 py-2 text-[#DFE0DF] placeholder-gray-400 transition focus:ring-2 focus:ring-[#ECB365]/70 focus:outline-none"
                            placeholder="Enter your email"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-semibold text-[#ECB365]">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={data.password}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-[#064663] bg-[#041C32] px-4 py-2 text-[#DFE0DF] placeholder-gray-400 transition focus:ring-2 focus:ring-[#ECB365]/70 focus:outline-none"
                            placeholder="Enter your password"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-semibold text-[#ECB365]">Confirm Password</label>
                        <input
                            type="password"
                            name="password_confirmation"
                            value={data.password_confirmation}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-[#064663] bg-[#041C32] px-4 py-2 text-[#DFE0DF] placeholder-gray-400 transition focus:ring-2 focus:ring-[#ECB365]/70 focus:outline-none"
                            placeholder="Re-enter your password"
                        />
                    </div>

                    <button
                        type="submit"
                        className="mt-4 w-full transform rounded-lg bg-[#ECB365] py-2 font-bold text-[#041C32] transition-transform hover:scale-[1.02] hover:bg-[#FFD785]"
                    >
                        Register
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-400">
                    Already have an account?{' '}
                    <Link href="/login" className="text-[#ECB365] hover:underline">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
}
