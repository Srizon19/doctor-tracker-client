import { apiServer } from "@/lib/api.server";


export default async function DoctorsPage(){

  // fetch data directly on the server

  const response = await apiServer('/doctors');

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Doctors</h1>
      <pre className="bg-gray-100 p-4 rounded-lg overflow-auto">
        {JSON.stringify(response, null, 2)}
      </pre>
    </div>
  )
}