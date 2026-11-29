import { apiServer } from "@/lib/api.server";
import { DoctorsToolbar } from "@/components/DoctorsToolbar";
import AddDoctorButton from "@/components/AddDoctor";
import DoctorTable from "@/components/DoctorTable";

export default async function DoctorPage({searchParams}){
  const params = await searchParams;

  const search = params.search || '';
  const specialization = params.specialization || '';
  const page = params.page || '1';


  const queryStr = new URLSearchParams({
    search,
    specialization,
    page,
    limit: '10'
  }).toString()

  console.log("the query string: ",queryStr);


  // fetch data from the backend
  const response = await apiServer(`/doctors?${queryStr}`);
  return (
    <div className="max-w-6xl mx-auto">
      {/* Header Section */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#0B1220] tracking-tight">Doctors</h1>
          <p className="text-slate-500 mt-1">Manage your hospital medical staff</p>
        </div>
        <AddDoctorButton />
      </div>

      {/* Toolbar (Search & Filters) */}
      <DoctorsToolbar 
        initialSearch={search} 
        initialSpecialization={specialization} 
      />

      {/* The Table */}
      <DoctorTable 
        data={response.data} 
        meta={response.meta} 
      />
    </div>
  );
}