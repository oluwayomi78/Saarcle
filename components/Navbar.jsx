"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import useLocalUser from "./useLocalUser";

export default function Navbar() {
    const pathname = usePathname();
    const { user, logout } = useLocalUser();

    const navItems = [
        { label: "Community", href: "/" },
        { label: "Membership", href: "/#membership" },
        { label: "Resources", href: "/#resources" },
        { label: "About Us", href: "/about" },
        { label: "Contact", href: "/contact" },
    ];

    return (
        <nav className="w-full bg-white border-b border-gray-100 px-6 py-4 md:px-12 lg:px-20 sticky top-0 z-50">
            <div className="flex items-center justify-between max-w-7xl mx-auto">
                
                <Link href="/" className="flex items-center gap-3">
                    <div className="w-8 h-8 text-blue-500">
                        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="50" cy="50" r="50" fill="currentColor" />
                            <circle cx="50" cy="50" r="35" stroke="white" strokeWidth="6" />
                            <circle cx="50" cy="50" r="18" fill="white" />
                        </svg>
                    </div>
                    <span className="text-xl font-bold tracking-wide text-black uppercase">
                        Saarcle
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.label}
                                href={item.href}
                                className={`text-sm font-medium transition-colors duration-200 ${
                                    isActive ? "text-blue-600 font-bold" : "text-gray-500 hover:text-black"
                                }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </div>

                <div className="flex items-center gap-4">
                    {user ? (
                        <div className="flex items-center gap-4">
                            <span className="text-sm font-medium text-gray-700">
                                Hi, <span className="text-blue-600 font-bold">{user.name}</span>
                            </span>
                            <button 
                                onClick={logout}
                                className="text-sm text-red-500 hover:text-red-700 font-medium hidden"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <Link
                            href="/login"
                            className="px-6 py-2 text-sm font-medium text-blue-500 border border-blue-500 rounded-lg hover:bg-blue-50 transition-colors duration-200"
                        >
                            Log in
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
