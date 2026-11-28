"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api";


export default function LoginPage(){
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState('');

    const handleLogin = async (e)=>{
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            await apiClient('/auth/login', {
                method: "POST",
                body: JSON.stringify({email, password}),
            });

            router.push('/dashboard');
            router.refresh();
        } catch (error) {
            setError(error.message);
        } finally{
            setIsLoading(false);
        }
    }



    return (
    <div className="min-h-screen flex">
        {/* Left Brand Panel (Hidden on mobile) */}
        <div className="hidden lg:flex w-1/2 bg-[#0B1220] text-white p-12 flex-col justify-between relative overflow-hidden">
            {/* Subtle grid background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] opacity-50"></div>
            
            <div className="relative z-10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-teal-700 flex items-center justify-center font-bold text-xl">
                DT
            </div>
            <span className="text-xl font-semibold tracking-tight">Doctor Tracker</span>
            </div>

            <div className="relative z-10">
            <h1 className="text-4xl font-bold tracking-tight mb-4">Care, measured.</h1>
            <p className="text-slate-400 text-lg max-w-md leading-relaxed">
                Manage doctors, track patients, and see your practice clearly — in one calm, focused workspace.
            </p>
            </div>

            <div className="relative z-10 text-sm text-slate-500">
            © {new Date().getFullYear()} Doctor Tracker. All rights reserved.
            </div>
        </div>

        {/* Right Form Panel */}
        <div className="flex-1 flex items-center justify-center p-8 bg-white">
            <div className="w-full max-w-md">
                <div className="lg:hidden flex items-center gap-3 mb-8">
                    <div className="w-8 h-8 rounded-lg bg-teal-700 text-white flex items-center justify-center font-bold text-sm">DT</div>
                    <span className="text-lg font-semibold text-gray-900">Doctor Tracker</span>
                </div>

                <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Welcome back</h2>
                <p className="text-gray-500 mt-2 mb-8">Sign in to your workspace to continue.</p>

                {error && (
                    <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg">
                    {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-5">
                    <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email address</label>
                    <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full h-11 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 outline-none transition-all"
                        placeholder="admin@doctortracker.app"
                    />
                    </div>

                    <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                    <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full h-11 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 outline-none transition-all"
                        placeholder="••••••••"
                    />
                    </div>

                    <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-11 bg-teal-700 hover:bg-teal-800 text-white font-medium rounded-lg transition-colors flex items-center justify-center disabled:opacity-70"
                    >
                    {isLoading ? 'Signing in...' : 'Sign in'}
                    </button>
                </form>

                <div className="mt-8 p-4 bg-teal-50 border border-teal-100 rounded-lg text-sm text-teal-800">
                    <strong>Demo credentials</strong><br />
                    admin@doctortracker.app<br />
                    Admin@123
                </div>
                </div>
            </div>
        </div>
  );
}