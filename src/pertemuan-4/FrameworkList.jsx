import frameworkData from "./framework.json";

export default function FrameworkList() {
  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4 sm:px-6 lg:px-8 font-sans relative overflow-hidden">
      
      {/* --- Efek Background Modern (Glow) --- */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-blue-100/60 to-transparent blur-3xl -z-10 rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto z-10 relative">
        {/* Header Title */}
        <div className="text-center mb-14">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            Eksplorasi <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Framework</span>
          </h1>
          <p className="text-slate-500 text-lg">Temukan teknologi yang tepat untuk membangun aplikasi hebat Anda.</p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {frameworkData.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-3xl p-6 sm:p-8 shadow-[0_2px_20px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] border border-slate-100 hover:border-blue-100 transition-all duration-300 hover:-translate-y-1.5 flex flex-col h-full"
            >
              {/* --- Bagian Header Card (Ikon, Judul, Developer) --- */}
              <div className="flex items-start gap-4 mb-5">
                {/* Ikon Inisial */}
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-blue-600 transition-all duration-300">
                  <span className="text-xl font-bold text-blue-600 group-hover:text-white transition-colors">
                    {item.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                
                <div>
                  <h2 className="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                    {item.name}
                  </h2>
                  <p className="text-xs font-medium text-slate-400 mt-1">
                    By <span className="text-slate-600">{item.details.developer}</span> • {item.details.releaseYear}
                  </p>
                </div>
              </div>

              {/* --- Bagian Deskripsi --- */}
              <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-1">
                {item.description}
              </p>

              {/* --- Bagian Tags --- */}
              <div className="flex flex-wrap gap-2 mb-8">
                {item.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-slate-50 text-slate-500 text-xs font-semibold rounded-lg border border-slate-200/60 group-hover:border-blue-100 group-hover:bg-blue-50/50 group-hover:text-blue-600 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* --- Bagian Tombol Call to Action --- */}
              <div className="mt-auto pt-5 border-t border-slate-100">
                <a
                  href={item.details.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-full py-2.5 px-4 bg-slate-50 hover:bg-blue-600 text-slate-700 hover:text-white text-sm font-semibold rounded-xl transition-all duration-300 group/btn"
                >
                  Visit Website
                  {/* Ikon Panah Diagonal */}
                  <svg 
                    className="w-4 h-4 ml-2 transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}