export default function ChartsLoading() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-pulse">
      {[...Array(3)].map((_, i) => (
        <div key={i} className={`bg-white border border-[#E6E8EC] rounded-2xl p-6 h-80 ${i === 2 ? 'lg:col-span-2' : ''}`}>
          <div className="h-5 bg-gray-200 rounded w-40 mb-6"></div>
          <div className="w-full h-48 bg-gray-100 rounded-xl"></div>
        </div>
      ))}
    </div>
  );
}