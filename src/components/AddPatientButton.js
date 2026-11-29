'use client';

import { useState } from 'react';
import PatientFormModal from './PatientFormModal';

export default function AddPatientButton({ doctors, defaultDoctorId }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="bg-teal-700 hover:bg-teal-800 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
        </svg>
        Add Patient
      </button>

      {isOpen && (
        <PatientFormModal 
          doctors={doctors} 
          onClose={() => setIsOpen(false)} 
          defaultDoctorId={defaultDoctorId}
        />
      )}
    </>
  );
}