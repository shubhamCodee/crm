import { Link, usePage } from '@inertiajs/react';

export default function Navbar() {
    const { auth }: any = usePage().props;

    return (
        <nav className="flex items-center justify-between bg-[#041C32] px-8 py-4 shadow-md">
            {/* Left side — Brand */}
            <div className="text-2xl font-bold tracking-wide text-[#ECB365]">
                <Link href={'/admin/dashboard'}>CRM</Link>
            </div>

            {/* Right side — Links */}
            <div className="flex items-center gap-6 font-medium text-[#DFE0DF]">
                <span>
                    Welcome, <span className="text-[#ECB365]">{auth?.user?.name || 'User'}</span>
                </span>

                <Link
                    href="/logout"
                    method="post"
                    as="button"
                    className="rounded-md border border-[#ECB365] px-4 py-1 text-[#ECB365] transition-all duration-200 hover:bg-[#ECB365] hover:text-[#041C32]"
                >
                    Logout
                </Link>
            </div>
        </nav>
    );
}
