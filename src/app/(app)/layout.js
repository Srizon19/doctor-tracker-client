import Sidebar from "@/components/Sidebar";


export default function AppLayout({children}){
    return (
        <div className="min-h-screen bg-[#F6F7F9]">
            <Sidebar />
            {/* Main Content Area */}
            <main className="ml-[260px] min-h-screen p-8">
                <div className="max-w-6xl mx-auto">
                {children}
                </div>
            </main>
        </div>
    );
}