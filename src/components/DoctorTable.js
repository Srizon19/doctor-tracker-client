'use client';

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

export default function DoctorTable({data, meta}){
    const pathname = usePathname();
    const searchParams = useSearchParams();

    // helper to create pagination links while keeping search/filters
    const createPageUrl = (pageNumber) =>{
        const params = new URLSearchParams(searchParams.toString());

        params.set('page', pageNumber.toString());
        return `${pathname}?${params.toString()}`;
    };

    return (
        <div className="bg-white border border-[#E6E8EC] rounded-2xl shadow-sm overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-[#F6F7F9] text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-[#E6E8EC]">
                    <th className="px-6 py-4">Doctor</th>
                    <th className="px-6 py-4">Specialization</th>
                    <th className="px-6 py-4">Hospital</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E8EC]">
                    {data.map((doc) => (
                    <tr key={doc._id} className="hover:bg-[#F6F7F9] transition-colors group">
                        <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center font-bold text-xs border border-teal-100">
                            {doc.name.replace('Dr. ', '').split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                            <div className="text-sm font-semibold text-gray-900">{doc.name}</div>
                            <div className="text-xs text-gray-500">{doc.email}</div>
                            </div>
                        </div>
                        </td>
                        <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-teal-50 text-teal-700 border border-teal-100">
                            {doc.specialization}
                        </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">{doc.hospital}</td>
                        <td className="px-6 py-4 text-right">
                        {/* We will wire this up to the patient detail page later */}
                        <Link href={`/doctors/${doc._id}`}>
                            <button className="text-sm font-medium text-teal-600 hover:text-teal-800 flex items-center justify-end gap-1 ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                                View
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                </svg>
                        </button>
                        </Link>
                        </td>
                    </tr>
                    ))}
                    
                    {data.length === 0 && (
                    <tr>
                        <td colSpan={4} className="px-6 py-16 text-center text-gray-500">
                        <div className="flex flex-col items-center gap-2">
                            <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <p>No doctors found matching your filters.</p>
                        </div>
                        </td>
                    </tr>
                    )}
                </tbody>
            </table>
        </div>

        {/* Pagination Footer */}
        <div className="px-6 py-4 border-t border-[#E6E8EC] flex items-center justify-between bg-white">
            <p className="text-sm text-gray-500">
            Showing <span className="font-medium">{(meta.page - 1) * meta.limit + 1}</span> to{' '}
            <span className="font-medium">{Math.min(meta.page * meta.limit, meta.total)}</span> of{' '}
            <span className="font-medium">{meta.total}</span> results
            </p>
            
            <div className="flex gap-2">
            <Link
                href={createPageUrl(meta.page - 1)}
                className={`px-3 py-1.5 text-sm border border-[#E6E8EC] rounded-lg font-medium transition-colors ${
                meta.page <= 1 ? 'pointer-events-none opacity-50 bg-gray-50' : 'bg-white hover:bg-gray-50 text-gray-700'
                }`}
            >
                Previous
            </Link>
            <Link
                href={createPageUrl(meta.page + 1)}
                className={`px-3 py-1.5 text-sm border border-[#E6E8EC] rounded-lg font-medium transition-colors ${
                meta.page >= meta.totalPages ? 'pointer-events-none opacity-50 bg-gray-50' : 'bg-white hover:bg-gray-50 text-gray-700'
                }`}
            >
                Next
            </Link>
            </div>
        </div>
        </div>
    );
}