export default function DashboardPage() {
  return (
    <div>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#0B1220] tracking-tight">Dashboard</h1>
          <p className="text-slate-500 mt-1">Overview of your practice — last 6 months</p>
        </div>
      </div>
      
      <div className="bg-white border border-[#E6E8EC] rounded-2xl p-8 text-center shadow-sm">
        <p className="text-slate-500">Dashboard charts and analytics will go here.</p>
      </div>
    </div>
  );
}