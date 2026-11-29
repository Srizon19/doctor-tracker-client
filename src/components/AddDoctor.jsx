'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const doctorSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.email('Invalid email format'),
    specialization: z.string().min(2, 'Specialization is required'),
    hospital: z.string().min(2, 'Hospital is required'),
    phone: z.string().min(5, 'Valid phone number required')
});

export default function AddDoctorButton() {
    const [isOpen, setIsOpen] = useState(false);
    const [serverError, setServerError] = useState('');
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm({
        resolver: zodResolver(doctorSchema)
    });

    const onSubmit = async (data) => {
        setServerError('');
        try {
            await apiClient('/doctors', {
                method: 'POST',
                body: JSON.stringify(data)
            });
            reset();
            setIsOpen(false);
            router.refresh();
        } catch (error) {
            setServerError(error.message || 'Failed to add doctor');
        }
    }

    return (
        <>
        <button 
            onClick={() => setIsOpen(true)}
            className="bg-teal-700 hover:bg-teal-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
        >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            Add Doctor
        </button>

        {isOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
            {/* 
                KEY MOBILE CHANGES HERE:
                1. max-h-[90vh]: Prevents modal from exceeding 90% of screen height.
                2. flex flex-col: Allows header to stay fixed while form scrolls.
            */}
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                
                {/* Header (Fixed) */}
                <div className="px-4 py-4 sm:px-6 border-b border-[#E6E8EC] flex justify-between items-center shrink-0">
                <h2 className="text-lg font-bold text-gray-900">Add New Doctor</h2>
                <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600 p-1">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
                </div>
                
                {/* Form (Scrollable) */}
                <form onSubmit={handleSubmit(onSubmit)} className="p-4 sm:p-6 space-y-4 overflow-y-auto custom-scrollbar">
                {serverError && (
                    <div className="p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-lg">
                    {serverError}
                    </div>
                )}
                
                {/* Name */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input 
                    {...register('name')} 
                    className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 outline-none transition-all ${
                        errors.name ? 'border-red-300 focus:ring-red-500/20' : 'border-[#E6E8EC] focus:ring-teal-500/20 focus:border-teal-600'
                    }`} 
                    placeholder="Dr. John Doe" 
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                </div>
                
                {/* Email */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input 
                    {...register('email')} 
                    type="email" 
                    className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 outline-none transition-all ${
                        errors.email ? 'border-red-300 focus:ring-red-500/20' : 'border-[#E6E8EC] focus:ring-teal-500/20 focus:border-teal-600'
                    }`} 
                    placeholder="john@hospital.com" 
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>
                
                {/* Specialization */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Specialization</label>
                    <input 
                    {...register('specialization')} 
                    className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 outline-none transition-all ${
                        errors.specialization ? 'border-red-300 focus:ring-red-500/20' : 'border-[#E6E8EC] focus:ring-teal-500/20 focus:border-teal-600'
                    }`} 
                    placeholder="Cardiology" 
                    />
                    {errors.specialization && <p className="text-red-500 text-xs mt-1">{errors.specialization.message}</p>}
                </div>
                
                {/* Hospital */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Hospital</label>
                    <input 
                    {...register('hospital')} 
                    className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 outline-none transition-all ${
                        errors.hospital ? 'border-red-300 focus:ring-red-500/20' : 'border-[#E6E8EC] focus:ring-teal-500/20 focus:border-teal-600'
                    }`} 
                    placeholder="City General Hospital" 
                    />
                    {errors.hospital && <p className="text-red-500 text-xs mt-1">{errors.hospital.message}</p>}
                </div>
                
                {/* Phone */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input 
                    {...register('phone')} 
                    className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 outline-none transition-all ${
                        errors.phone ? 'border-red-300 focus:ring-red-500/20' : 'border-[#E6E8EC] focus:ring-teal-500/20 focus:border-teal-600'
                    }`} 
                    placeholder="+1 234 567 890" 
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                </div>
                
                {/* 
                    KEY MOBILE CHANGES HERE:
                    1. flex-col-reverse sm:flex-row: Stacks buttons on mobile, side-by-side on desktop.
                    2. The 'Save' button appears on top of 'Cancel' on mobile for easier thumb reach.
                */}
                <div className="pt-4 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                    <button 
                    type="button" 
                    onClick={() => setIsOpen(false)} 
                    className="w-full sm:w-auto px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 border border-[#E6E8EC] rounded-lg transition-colors"
                    >
                    Cancel
                    </button>
                    <button 
                    type="submit" 
                    disabled={isSubmitting} 
                    className="w-full sm:w-auto px-4 py-2.5 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg disabled:opacity-70 transition-colors flex items-center justify-center gap-2"
                    >
                    {isSubmitting ? 'Saving...' : 'Save Doctor'}
                    </button>
                </div>
                </form>
            </div>
            </div>
        )}
        </>
    )
}