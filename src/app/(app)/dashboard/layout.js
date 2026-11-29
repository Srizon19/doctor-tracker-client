import { ReactNode, Suspense } from 'react';

export default function DashboardLayout({
  children,
  stats,
  charts,
}) {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#0B1220] tracking-tight">Dashboard</h1>
          <p className="text-slate-500 mt-1">Overview of your practices performance</p>
        </div>
      </div>

      {/* The Stats Slot */}
      <Suspense fallback={<div>Loading stats...</div>}>
        {stats}
      </Suspense>
      
      {/* The Charts Slot */}
      <Suspense fallback={<div>Loading charts...</div>}>
        {charts}
      </Suspense>
      
      {/* The default children slot (we won't use this much, but it's required) */}
      {children}
    </div>
  );
}