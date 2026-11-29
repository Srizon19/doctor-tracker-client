'use client';

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

export default function DoctorTable({ data, meta }) {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    // helper to create pagination links while keeping search/filters
    const createPageUrl = (pageNumber) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('page', pageNumber.toString());
        return `${pathname}?${params.toString()}`;
    };

    if (data.length === 0) {
        return (
            <div className="bg-white border border-[#E6E8EC] rounded-2xl p-16 text-center shadow-sm">
                <div className="flex flex-col items-center gap-2">
                    <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <h3 className="text-lg font-medium text-gray-900 mt-2">No doctors found</h3>
                    <p className="text-gray-500">Try adjusting your search or filters.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white border border-[#E6E8EC] rounded-2xl shadow-sm overflow-hidden flex flex-col">
            
            {/* DESKTOP TABLE (Hidden on Mobile) */}
            <div className="hidden md:block overflow-x-auto">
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
                                        <div className="w-9 h-9 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center font-bold text-xs border border-teal-100 shrink-0">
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
                                    <Link href={`/doctors/${doc._id}`} className="text-sm font-medium text-teal-600 hover:text-teal-800 inline-flex items-center justify-end gap-1 ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                                        View
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                        </svg>
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* MOBILE CARDS (Hidden on Desktop) */}
            <div className="md:hidden flex flex-col divide-y divide-[#E6E8EC]">
                {data.map((doc) => (
                    <div key={doc._id} className="p-4 flex flex-col gap-3 hover:bg-gray-50 transition-colors">
                        <div className="flex justify-between items-start">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center font-bold text-sm border border-teal-100 shrink-0">
                                    {doc.name.replace('Dr. ', '').split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-gray-900">{doc.name}</div>
                                    <div className="text-xs text-gray-500">{doc.email}</div>
                                </div>
                            </div>
                            {/* Always visible on mobile */}
                            <Link href={`/doctors/${doc._id}`} className="p-2 text-teal-600 bg-teal-50 rounded-full">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>
                        </div>
                        
                        <div className="flex items-center gap-2 mt-1">
                            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-medium bg-teal-50 text-teal-700 border border-teal-100">
                                {doc.specialization}
                            </span>
                            <span className="text-xs text-gray-500 truncate">{doc.hospital}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* PAGINATION FOOTER (Responsive) */}
            <div className="px-4 md:px-6 py-4 border-t border-[#E6E8EC] flex flex-col md:flex-row items-center justify-between bg-white gap-4">
                <p className="text-sm text-gray-500 text-center md:text-left">
                    Showing <span className="font-medium">{(meta.page - 1) * meta.limit + 1}</span> to{' '}
                    <span className="font-medium">{Math.min(meta.page * meta.limit, meta.total)}</span> of{' '}
                    <span className="font-medium">{meta.total}</span> results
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
    );
}