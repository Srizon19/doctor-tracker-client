"use client";

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';

export const DoctorsToolbar = ({ initialSearch, initialSpecialization }) => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    //local state for the input
    const [search, setSearch] = useState(initialSearch);

    //Sync state during render for Browser back button
    const [prevInitialSearch, setPrevInitialSearch] = useState(initialSearch);
    if (initialSearch != prevInitialSearch) {
        setPrevInitialSearch(initialSearch);
        setSearch(initialSearch);
    }

    //update URL function
    const updateUrl = useCallback((params) => {
        const newParams = new URLSearchParams(searchParams.toString());

        Object.entries(params).forEach(([key, value]) => {
            if (value) newParams.set(key, value.toString());
            else newParams.delete(key);
        })

        router.push(`${pathname}?${newParams.toString()}`);
    }, [pathname, router, searchParams])

    //debounce search: wait 300ms after typing before updating the URL
    useEffect(() => {
        const timer = setTimeout(() => {
            if (search !== initialSearch) {
                updateUrl({ search, page: 1 });
            }
        }, 300)
        return () => clearTimeout(timer);
    }, [search, initialSearch, updateUrl])

    return (
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6">
            {/* Search Input */}
            <div className="relative flex-1 w-full sm:max-w-md">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    // Changed py-2 to py-2.5 for better touch target
                    className="w-full pl-9 pr-4 py-2.5 text-sm border border-[#E6E8EC] rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 bg-white"
                />
            </div>

            {/* Specialization Filter */}
            <select
                value={initialSpecialization}
                onChange={(e) => updateUrl({ specialization: e.target.value, page: 1 })}
                // Added w-full sm:w-auto and py-2.5
                className="w-full sm:w-auto px-4 py-2.5 text-sm border border-[#E6E8EC] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 text-gray-700 cursor-pointer"
            >
                <option value="">All Specializations</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Neurology">Neurology</option>
                <option value="Pediatrics">Pediatrics</option>
                <option value="Orthopedics">Orthopedics</option>
                <option value="Dermatology">Dermatology</option>
            </select>
        </div>
    )
}