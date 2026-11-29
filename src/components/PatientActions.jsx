'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api";
import PatientEditModal from "./PatientEditModal";

export default function PatientActions ({patient, doctors}){
    console.log('Initiated patient action render.....');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isEditOpen, setIsEditOpen] = useState(false);
    console.log('value of isEditOpen: ', isEditOpen);
    console.log('value of isMenuOpen: ', isMenuOpen);
    const [isDeleting, setIsDeleting] = useState(false);

    const router = useRouter();

    const handleDelete = async ()=>{
        if(!window.confirm(`Are you sure you want to delete ${patient.name}?`)) return;

        setIsDeleting(true);

        try {
            await apiClient(`/patients/${patient._id}`,{method: 'DELETE'});
            router.refresh();
        } catch (error) {
            alert('Failed to delete patient');
        }finally{
            setIsDeleting(false);
            setIsMenuOpen(false);
        }
    }

    return (
    <div className="relative flex justify-end">
      <button 
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
        </svg>
      </button>

      {isMenuOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsMenuOpen(false)} />
          <div className="absolute right-0 top-full mt-1 w-36 bg-white border border-[#E6E8EC] rounded-lg shadow-lg z-20 py-1 overflow-hidden">
            <button 
              onClick={() => { setIsEditOpen(true); setIsMenuOpen(false); }}
              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Edit Patient
            </button>
            <button 
              onClick={handleDelete}
              disabled={isDeleting}
              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
            >
              {isDeleting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </>
      )}

      {/* Edit Modal Component */}
      {isEditOpen && (
        <PatientEditModal 
          patient={patient} 
          doctors={doctors} 
          onClose={() => setIsEditOpen(false)} 
        />
      )}
    </div>
  );
}