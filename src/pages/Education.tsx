export default function EducationPage() {
  return (
    <div className="max-w-4xl mx-auto py-10 px-6">
      <h1 className="text-3xl font-bold mb-8 border-l-4 border-indigo-600 pl-4">Formation Académique</h1>
      
      <div className="relative border-l border-slate-200 ml-4 pl-8 space-y-12">
        {/* LST SIR */}
        <div className="relative">
          <div className="absolute -left-[41px] top-1 w-5 h-5 bg-indigo-600 rounded-full border-4 border-white"></div>
          <h3 className="text-xl font-bold">Licence Sciences et Techniques (LST)</h3>
          <p className="text-indigo-600 font-medium">Systèmes d’Information Répartis (SIR)</p>
          <p className="text-slate-500 text-sm italic">Faculté des Sciences et Techniques - Université Cadi Ayyad, Marrakech</p>
          <p className="text-slate-400 text-sm mt-1">2026 - Présent</p>
        </div>

        {/* DEUST / Bac */}
        <div className="relative">
          <div className="absolute -left-[41px] top-1 w-5 h-5 bg-slate-300 rounded-full border-4 border-white"></div>
          <h3 className="text-xl font-bold text-slate-700">Diplôme d'Études Universitaires (DEUST)</h3>
          <p className="text-slate-500">MIP (Mathématiques, Informatique, Physique)</p>
          <p className="text-slate-400 text-sm italic">FST Marrakech</p>
        </div>
      </div>
    </div>
  );
}