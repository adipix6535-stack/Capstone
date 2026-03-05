export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      {/* Header */}
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold text-indigo-900"> UNIDOCS 📚</h1>
        <p className="text-indigo-600 mt-2">Premium stationery delivered to your doorstep</p>
      </header>

      {/* Banner with your specified gradient */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 shadow-xl h-48 flex items-center justify-center">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative text-center">
          <p className="text-white text-2xl font-semibold mb-2">Quality Stationery for Every Need</p>
          <p className="text-indigo-100">Notebooks • Pens • Art Supplies • Office Essentials</p>
        </div>
      </div>

      {/* Start Shopping Button - Made more attractive */}
      <div className="mt-12 flex justify-center">
        <a
          href="/products"
          className="group relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-2">
            Start Shopping 
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </a>
      </div>

      {/* Simple decorative element */}
      <div className="mt-16 text-center text-indigo-400 text-sm">
      </div>
    </div>
  );
}