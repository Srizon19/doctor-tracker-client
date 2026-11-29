export default function DashboardStats({ stats }) {
  const cards = [
    { label: 'Total Doctors', value: stats.totalDoctors, icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M4 20a8 8 0 0 1 16 0' },
    { label: 'Total Patients', value: stats.totalPatients, icon: 'M16 20a4 4 0 0 0-8 0 M12 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z' },
    { label: 'Avg. Patients / Doctor', value: stats.avgPatientsPerDoctor, icon: 'M4 19V9M10 19V5M16 19v-7M22 19H2' },
    { label: 'Active Staff', value: stats.totalDoctors, icon: 'M3 17l6-6 4 4 8-8 M15 7h6v6' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((card, i) => {
        console.log("card: ", card);
        return (
            <div key={i} className="bg-white border border-[#E6E8EC] rounded-2xl p-5 shadow-sm">
            <div className="flex justify-between items-start mb-4">
                <span className="text-sm font-medium text-gray-500">{card.label}</span>
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={card.icon} />
                </svg>
                </div>
            </div>
            <div className="text-3xl font-bold text-[#0B1220] tracking-tight">{card.value}</div>
            </div>
        )
      })}
    </div>
  );
}