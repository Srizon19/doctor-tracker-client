'use client';

import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Legend, Sector 
} from 'recharts';

const COLORS = ['#0F766E', '#6366F1', '#F59E0B', '#0EA5E9'];
const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function DashboardCharts({ charts }) {
  // Format the date data for Recharts
  const timeData = charts.patientsOverTime.map((item) => ({
    name: monthNames[item._id - 1] || 'Unknown',
    patients: item.count,
  }));

  // 1. Define the custom shape renderer for the Pie chart
  const renderPieShape = (props) => {
    const { index, ...sectorProps } = props;
    // Apply the color from our palette based on the index
    return <Sector {...sectorProps} fill={COLORS[index % COLORS.length]} />;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      {/* Patients over time (Area Chart) */}
      <div className="bg-white border border-[#E6E8EC] rounded-2xl p-6 shadow-sm">
        <h3 className="text-base font-bold text-gray-900 mb-6">Patient Growth</h3>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={timeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorPatients" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0F766E" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#0F766E" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E6E8EC" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Area type="monotone" dataKey="patients" stroke="#0F766E" strokeWidth={2} fillOpacity={1} fill="url(#colorPatients)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Doctors (Bar Chart) */}
      <div className="bg-white border border-[#E6E8EC] rounded-2xl p-6 shadow-sm">
        <h3 className="text-base font-bold text-gray-900 mb-6">Top Doctors by Patient Load</h3>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={charts.patientsPerDoctor} layout="vertical" margin={{ top: 0, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E6E8EC" />
              <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
              <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#374151' }} width={100} />
              <Tooltip cursor={{ fill: '#F6F7F9' }} contentStyle={{ borderRadius: '8px', border: 'none' }} />
              <Bar dataKey="count" fill="#0F766E" radius={[0, 4, 4, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Patient Conditions (Donut Chart) */}
      <div className="bg-white border border-[#E6E8EC] rounded-2xl p-6 shadow-sm">
        <h3 className="text-base font-bold text-gray-900 mb-6">Patient Conditions</h3>
        <div className="h-72 w-full flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={charts.conditionStats}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={5}
                dataKey="value"
                nameKey="_id"
                shape={renderPieShape} // 2. Use the shape prop instead of Cell
              />
              <Tooltip contentStyle={{ borderRadius: '8px', border: 'none' }} />
              {/* 3. Use position instead of verticalAlign */}
              <Legend 
                position="bottom" 
                iconType="circle" 
                wrapperStyle={{ paddingTop: '20px' }} 
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}