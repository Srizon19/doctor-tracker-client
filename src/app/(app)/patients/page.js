import { apiServer } from "@/lib/api.server";
import PatientsToolbar from "@/components/PatientsToolbar";
import PatientsTable from "@/components/PatientsTable";

export default async function PatientPage({searchParams}) {

    const params = await searchParams;

    const search = params.search || '';
    const condition = params.condition ||  '';
    const doctorId = params.doctorId || '';
    const page = params.page || '1';

    const patientQuery = new URLSearchParams({search, condition, doctorId, page, limit: '10'}).toString();

    const patientResponse = await apiServer(`/patients?${patientQuery}`);

    const doctorResponse = await apiServer(`/doctors?limit=${100}`);

    return(
        <div className="mex-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-[#0B1220] tracking-tight">Patients</h1>
                    <p className="text-slate-500 mt-1">Manage all patients across your hospital</p>
                </div>
                {/* We'll build the Add Patient button in the next step, but you can place it here */}
                <button className="bg-teal-700 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-800 transition-colors">
                    + Add Patient
                </button>
            </div>

            <PatientsToolbar
                initialSearch={search}
                initialCondition={condition}
                initialDoctorId={doctorId}
                doctors={doctorResponse.data}
            ></PatientsToolbar>
            <PatientsTable
                data={patientResponse.data}
                meta={patientResponse.meta}
                doctors={doctorResponse.data}
            ></PatientsTable>
        </div>
        
    )

    
}