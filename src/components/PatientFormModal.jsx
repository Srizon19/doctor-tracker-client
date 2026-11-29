'use client';

import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";


const patientSchema = z.object({
  name: z.string().min(2, 'Name required'),
  age: z.coerce.number().min(0, 'Invalid age'),
  gender: z.enum(['Male', 'Female', 'Other']),
  condition: z.string().min(2, 'Condition required'),
  contact: z.string().min(5, 'Contact required'),
  doctor: z.string(),
});

export default function PatientFormModal({patient, doctors, onClose, defaultDoctorId}){
    console.log("patient edit modal is rendering .....")
    const router = useRouter();
    const isEditMode = !!patient; //the reason of this to make it boolean

    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(patientSchema),
    defaultValues: isEditMode?{
      name: patient.name,
      age: patient.age,
      gender: patient.gender,
      condition: patient.condition,
      contact: patient.contact,
      doctor: patient.doctor?._id || '',
    } : {
        name: '',
        age: 0,
        gender: 'Male',
        condition: '',
        contact: '',
        doctor: defaultDoctorId || '',

      
    }
  }); 

  const onSubmit = async (data) =>{
        try {
            if(isEditMode){
                await apiClient(`/patients/${patient._id}`,{
                    method: "PUT",
                    body: JSON.stringify(data),
                })
            }else{
                await apiClient(`/patients`, {
                    method: "POST",
                    body: JSON.stringify(data),
                });
            }
            
            router.refresh();
            onClose();
        } catch (error) {
            alert(isEditMode? 'Failed to update patient' : 'Failed to add patient');
        }

    
    }

   return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E6E8EC] flex justify-between items-center">
            <h2 className="text-lg font-bold text-gray-900">{isEditMode? 'Edit Patient' : 'Add Patient'}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            </div>
            
            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
            <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input {...register('name')} className="w-full px-3 py-2 text-sm border rounded-lg" />
                </div>
                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                <input type="number" {...register('age')} className="w-full px-3 py-2 text-sm border rounded-lg" />
                </div>
                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                <select {...register('gender')} className="w-full px-3 py-2 text-sm border rounded-lg bg-white">
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                </select>
                </div>
                <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Condition</label>
                <input {...register('condition')} className="w-full px-3 py-2 text-sm border rounded-lg" />
                </div>
                <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Contact</label>
                <input {...register('contact')} className="w-full px-3 py-2 text-sm border rounded-lg" />
                </div>
                <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Doctor</label>
                <select {...register('doctor')} className="w-full px-3 py-2 text-sm border rounded-lg bg-white">
                    <option value="">Select a doctor...</option>
                    {doctors.map(doc => <option key={doc._id} value={doc._id}>{doc.name}</option>)}
                </select>
                </div>
            </div>
            
            <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 border rounded-lg hover:bg-gray-50">Cancel</button>
                <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-sm font-medium text-white bg-teal-700 rounded-lg hover:bg-teal-800 disabled:opacity-70">
                {isSubmitting ? 'Saving...' : (isEditMode? 'Save Changes' : 'Add Patient')}
                </button>
            </div>
            </form>
        </div>
    </div>
    );
}

