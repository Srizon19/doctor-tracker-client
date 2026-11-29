'use client';


import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";


export default function PatientsToolbar({
    initialSearch, 
    initialCondition,
    initialDoctorId,
    doctors
}){

    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [search, setSearch] = useState(initialSearch);


    const [prevSearch, setPrevSearch] = useState(initialSearch);
    if(initialSearch !== prevSearch){
        setPrevSearch(initialSearch);
        setSearch(initialSearch);
    }


    const updateUrl = useCallback((params)=>{
        const newParams = new URLSearchParams(searchParams.toString());
        Object.entries(params).forEach(([key, value])=>{
            if(value) newParams.set(key, value.toString());
            else newParams.delete(key);
        })

        router.push(`${pathname}?${newParams.toString()}`);
    },[pathname, router, searchParams])

    useEffect(()=>{
        const timer = setTimeout(()=>{
            if(search !== initialSearch){
                updateUrl({search, page: 1});
            }
        },300)

        return ()=> clearTimeout(timer);
    },[search, initialSearch, updateUrl]);


    return (
        <div className="flex flex-col md:flex-row gap-3 mb-6">
            {/* Search */}
            <div className="relative flex-1">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                type="text"
                placeholder="Search patient or contact..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm border border-[#E6E8EC] rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 bg-white"
                />
            </div>

            <div className="grid grid-cols-2 md:flex gap-3">
                {/* Condition Filter */}
                <select
                value={initialCondition}
                onChange={(e) => updateUrl({ condition: e.target.value, page: 1 })}
                className="px-3 py-2 text-sm border border-[#E6E8EC] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-gray-700 w-full md:w-auto"
                >
                <option value="">All Conditions</option>
                <option value="Diabetes">Diabetes</option>
                <option value="Hypertension">Hypertension</option>
                <option value="Cardiac">Cardiac</option>
                <option value="Asthma">Asthma</option>
                <option value="Migraine">Migraine</option>
                </select>

                {/* Doctor Filter */}
                <select
                value={initialDoctorId}
                onChange={(e) => updateUrl({ doctorId: e.target.value, page: 1 })}
                className="px-3 py-2 text-sm border border-[#E6E8EC] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-gray-700 w-full md:w-auto max-w-[200px] truncate"
                >
                <option value="">All Doctors</option>
                {doctors.map(doc => (
                    <option key={doc._id} value={doc._id}>{doc.name}</option>
                ))}
                </select>
            </div>
        </div>
    )
}