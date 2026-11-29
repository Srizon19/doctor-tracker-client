'use client';

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api";
import { createPortal } from "react-dom";
import PatientFormModal from "./PatientFormModal";

export default function PatientActions ({patient, doctors}){
    console.log('Initiated patient action render.....');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    // need a ref to the button to calculate its position on the screen
    const buttonRef = useRef(null);
    const [coords, setCoords] = useState({top:0,left:0});

    const router = useRouter();

    //calculating position when opening
    const toggleMenu = ()=>{
        if(!isMenuOpen && buttonRef.current){
            const rect = buttonRef.current.getBoundingClientRect();

            setCoords({
                top: rect.bottom + window.scrollY + 4,
                left: rect.right + window.scrollX - 144
            })
        }

        setIsMenuOpen(!isMenuOpen);
    }

    //close menu on scroll to prevent it from floating away
    
    useEffect(()=>{
        const handleScroll = () => setIsMenuOpen(false);
        window.addEventListener('scroll', handleScroll, true);
        return () => window.removeEventListener('scroll',handleScroll, true);
    },[])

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
        ref={buttonRef}
        onClick={toggleMenu}
        className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
        </svg>
      </button>

      {isMenuOpen && typeof document !== 'undefined' && createPortal (
        <>
          {/* Invisible backdrop to close menu when clicking outside */}
          <div className="fixed inset-0 z-40" onClick={() => setIsMenuOpen(false)} />
          
          {/* The actual menu */}
          <div 
            className="absolute z-50 w-36 bg-white border border-[#E6E8EC] rounded-lg shadow-lg py-1 overflow-hidden"
            style={{ top: coords.top, left: coords.left }}
          >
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
        </>,
        document.body
      )}

      {/* Edit Modal Component */}
      {isEditOpen && (
        <PatientFormModal 
          patient={patient} 
          doctors={doctors} 
          onClose={() => setIsEditOpen(false)} 
        />
      )}
    </div>
  );
}