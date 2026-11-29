"use client";

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { apiClient } from "@/lib/api"
import { useState } from "react"

export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false); // Mobile menu state

    const handleLogout = async () => {
        try {
            await apiClient('/auth/logout', { method: 'POST' });
            router.push('/login');
            router.refresh();
        } catch (error) {
            console.error("Logout failed: ", error);
        }
    }

    const navItems = [
        {
            name: 'Dashboard',
            href: '/dashboard',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                    <rect x="3" y="3" width="7" height="9" rx="1.5" />
                    <rect x="14" y="3" width="7" height="5" rx="1.5" />
                    <rect x="14" y="12" width="7" height="9" rx="1.5" />
                    <rect x="3" y="16" width="7" height="5" rx="1.5" />
                </svg>
            ),
        },
        {
            name: 'Doctors',
            href: '/doctors',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                    <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
                    <path d="M4 20a8 8 0 0 1 16 0" />
                    <path d="M19 4v4M21 6h-4" />
                </svg>
            ),
        },
        {
            name: 'Patients',
            href: '/patients',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                    <path d="M16 20a4 4 0 0 0-8 0" />
                    <circle cx="12" cy="9" r="3.5" />
                    <path d="M3 20a6 6 0 0 1 4-5.6M21 20a6 6 0 0 0-4-5.6" />
                </svg>
            ),
        },
    ];

    return (
        <>
            {/* MOBILE HEADER (Visible only on mobile) */}
            <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-[#0B1220] text-white flex items-center justify-between px-4 z-40 border-b border-white/10">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-teal-700 flex items-center justify-center font-bold text-sm">
                        DT
                    </div>
                    <span className="text-lg font-semibold tracking-tight">Doctor Tracker</span>
                </div>
                <button onClick={() => setIsOpen(true)} className="p-2 text-slate-300 hover:text-white">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                        <path d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>

            {/* MOBILE BACKDROP (Darkens the screen when menu is open) */}
            {isOpen && (
                <div 
                    className="md:hidden fixed inset-0 bg-black/60 z-40 backdrop-blur-sm transition-opacity"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* SIDEBAR (Fixed on Desktop, Slide-over on Mobile) */}
            <aside className={`
                fixed top-0 left-0 h-screen w-[260px] bg-[#0B1220] text-white flex flex-col border-r border-white/10 z-50
                transition-transform duration-300 ease-in-out
                ${isOpen ? 'translate-x-0' : '-translate-x-full'}
                md:translate-x-0
            `}>
                {/* Brand & Mobile Close Button */}
                <div className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-teal-700 flex items-center justify-center font-bold text-sm">
                            DT
                        </div>
                        <span className="text-lg font-semibold tracking-tight">Doctor Tracker</span>
                    </div>
                    {/* Close button only visible on mobile */}
                    <button onClick={() => setIsOpen(false)} className="md:hidden text-slate-400 hover:text-white">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                            <path d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Navigation */}
                <div className="px-4 mt-4 flex-1">
                    <p className="px-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Workspace</p>
                    <nav className="space-y-1">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)} // Close menu on click (mobile)
                                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                                        isActive
                                            ? 'bg-white/10 text-white'
                                            : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                                    }`}
                                >
                                    {item.icon}
                                    {item.name}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* User / Logout */}
                <div className="p-4 border-t border-white/10">
                    <div className="flex items-center justify-between px-2">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-teal-900 text-teal-200 flex items-center justify-center text-xs font-bold">
                                AD
                            </div>
                            <div>
                                <p className="text-sm font-medium text-white">Admin</p>
                                <p className="text-xs text-slate-500">Administrator</p>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                            title="Log out"
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
                            </svg>
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
}