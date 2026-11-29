'use client';

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import PatientActions from "./PatientActions";

export default function PatientsTable({data, meta, doctors}){
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const createPageUrl = (pageNumber) =>{
        const params = new URLSearchParams(searchParams.toString());
        params.set('page', pageNumber.toString());
        return `${pathname}?${params.toString()}`;
    }


    if(data.length === 0){
        return (
            <div className="bg-white border border-[#E6E8EC] rounded-2xl p-16 text-center shadow-sm">
                <h3 className="text-lg font-medium text-gray-900 mb-1">No patients found</h3>
                <p className="text-gray-500">Try adjusting your search or filters.</p>
            </div>
        )
    }


    return (
        <div className="bg-white border border-[#E6E8EC] rounded-2xl shadow-sm overflow-hidden flex flex-col">
      
            {/* DESKTOP TABLE (Hidden on Mobile) */}
            <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-[#F6F7F9] text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-[#E6E8EC]">
                    <th className="px-6 py-4">Patient</th>
                    <th className="px-6 py-4">Condition</th>
                    <th className="px-6 py-4">Assigned Doctor</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E8EC]">
                    {data.map((patient) => (
                    <tr key={patient._id} className="hover:bg-[#F6F7F9] transition-colors group">
                        <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-xs border border-slate-200">
                            {patient.name.substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                            <div className="text-sm font-semibold text-gray-900">{patient.name}</div>
                            <div className="text-xs text-gray-500">{patient.age} yrs • {patient.gender}</div>
                            </div>
                        </div>
                        </td>
                        <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-teal-50 text-teal-700 border border-teal-100">
                            {patient.condition}
                        </span>
                        </td>
                        <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">{patient.doctor?.name || 'Unassigned'}</div>
                        <div className="text-xs text-gray-500">{patient.doctor?.specialization}</div>
                        </td>
                        <td className="px-6 py-4 text-right">
                        <PatientActions patient={patient} doctors={doctors} />
                        </td>
                    </tr>
                    ))}
                </tbody>
                </table>
            </div>

            {/* MOBILE CARDS (Hidden on Desktop) */}
            <div className="md:hidden flex flex-col divide-y divide-[#E6E8EC]">
                {data.map((patient) => (
                <div key={patient._id} className="p-4 flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-sm border border-slate-200">
                        {patient.name.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                        <div className="text-sm font-bold text-gray-900">{patient.name}</div>
                        <div className="text-xs text-gray-500">{patient.age} yrs • {patient.gender} • {patient.contact}</div>
                        </div>
                    </div>
                    <PatientActions patient={patient} doctors={doctors} />
                    </div>
                    
                    <div className="flex items-center gap-2 mt-1">
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-[11px] font-medium bg-teal-50 text-teal-700 border border-teal-100">
                        {patient.condition}
                    </span>
                    <span className="text-xs text-gray-500 truncate">
                        Dr. {patient.doctor?.name.replace('Dr. ', '') || 'Unassigned'}
                    </span>
                    </div>
                </div>
                ))}
            </div>

            {/* PAGINATION FOOTER */}
            <div className="px-4 md:px-6 py-4 border-t border-[#E6E8EC] flex flex-col md:flex-row items-center justify-between bg-white gap-4">
                <p className="text-sm text-gray-500">
                Showing <span className="font-medium">{(meta.page - 1) * meta.limit + 1}</span> to{' '}
                <span className="font-medium">{Math.min(meta.page * meta.limit, meta.total)}</span> of{' '}
                <span className="font-medium">{meta.total}</span> patients
                </p>
                
                <div className="flex gap-2 w-full md:w-auto">
                <Link
                    href={createPageUrl(meta.page - 1)}
                    className={`flex-1 md:flex-none text-center px-4 py-2 text-sm border border-[#E6E8EC] rounded-lg font-medium transition-colors ${
                    meta.page <= 1 ? 'pointer-events-none opacity-50 bg-gray-50' : 'bg-white hover:bg-gray-50 text-gray-700'
                    }`}
                >
                    Previous
                </Link>
                <Link
                    href={createPageUrl(meta.page + 1)}
                    className={`flex-1 md:flex-none text-center px-4 py-2 text-sm border border-[#E6E8EC] rounded-lg font-medium transition-colors ${
                    meta.page >= meta.totalPages ? 'pointer-events-none opacity-50 bg-gray-50' : 'bg-white hover:bg-gray-50 text-gray-700'
                    }`}
                >
                    Next
                </Link>
                </div>
            </div>
        </div>
    )
}