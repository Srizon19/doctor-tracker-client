import Sidebar from '@/components/Sidebar';

export default function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#F6F7F9]">
      <Sidebar />
      
      <main className="md:ml-[260px] min-h-screen pt-20 md:pt-8 pb-8 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}