import { apiServer } from "@/lib/api.server";
import Link from "next/link";
import { notFound } from "next/navigation";
import PatientsTable from "@/components/PatientsTable";
import AddPatientButton from "@/components/AddPatientButton";


export default async function DoctorDetailPage({params}) {
    // await the params (Next JS 15 requirement)
    const {doctorId} = await params;
    
    //fetch specific doctor
    let doctorResponse;
    let patientResponse;
    let allDoctorsResponse;
    try {
        const [docRes, patRes, allDocRes] = await Promise.all([
            apiServer(`/doctors/${doctorId}`),
            apiServer(`/patients?doctorId=${doctorId}&limit=50`),
            apiServer(`/doctors?limit=100`)

        ]);

        doctorResponse = docRes;
        patientResponse = patRes;
        allDoctorsResponse = allDocRes;
    } catch (error) {
        notFound();
    }

    const doctor = doctorResponse.data;

    
    return (
        <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <Link 
            href="/doctors" 
            className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-teal-600 mb-6 transition-colors"
        >
            <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
            Back to Doctors
        </Link>

        {/* Doctor Profile Card */}
        <div className="bg-white border border-[#E6E8EC] rounded-2xl p-8 shadow-sm mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold text-xl border border-teal-100">
                {doctor.name.replace('Dr. ', '').split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase()}
            </div>
            <div>
                <h1 className="text-2xl font-bold text-[#0B1220] tracking-tight flex items-center gap-3">
                {doctor.name}
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-teal-50 text-teal-700 border border-teal-100">
                    {doctor.specialization}
                </span>
                </h1>
                <p className="text-slate-500 mt-1">{doctor.hospital}</p>
            </div>
            </div>

            <div className="flex flex-col gap-2 text-sm text-gray-600 bg-gray-50 p-4 rounded-xl border border-gray-100 min-w-[250px]">
            <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                {doctor.phone}
            </div>
            <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                {doctor.email}
            </div>
            </div>
        </div>

        {/* Patients Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 gap-4">
            <div>
            <h2 className="text-lg font-bold text-[#0B1220]">Patients</h2>
            <p className="text-sm text-slate-500 mt-1">Patients assigned to {doctor.name}</p>
            </div>
            
            {/* Add Patient Button - Pre-selecting this doctor */}
            <AddPatientButton 
            doctors={allDoctorsResponse.data} 
            defaultDoctorId={doctor._id} 
            />
        </div>

        {/* Patients Table - Reused! */}
        <PatientsTable 
            data={patientResponse.data} 
            meta={patientResponse.meta} 
            doctors={allDoctorsResponse.data}
        />
        </div>
    );
}