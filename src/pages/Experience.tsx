export default function Experience() {
  const experiences = [
    {
      title: "Projet Académique : Réseaux & Télécoms",
      company: "FST Marrakech",
      date: "Janvier 2026",
      description: "Configuration de réseaux locaux (VLAN, Routage statique/dynamique)  Cisco Packet Tracer. ICMP DHCP."
    },
    {
      title: "Développement Full-Stack (Projet d'Étude)",
      company: "LST SIR",
      date: "2025",
      description: "Conception d'une application de gestion.Backend  Java Frontendـ React."
    }
  ];

  return (
    <section className="py-10">
      <h2 className="text-3xl font-bold mb-10 border-l-4 border-indigo-600 pl-4">Parcours & Expériences</h2>
      <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
        {experiences.map((exp, i) => (
          <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
            {/* Icon/Dot */}
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-indigo-600 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
              <span className="text-xs font-bold">{i + 1}</span>
            </div>
            {/* Content */}
            <div className="w-[calc(100%-4rem)] md:w-[45%] p-6 rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between space-x-2 mb-1">
                <div className="font-bold text-slate-900">{exp.title}</div>
                <time className="text-xs font-medium text-indigo-600 uppercase">{exp.date}</time>
              </div>
              <div className="text-indigo-500 text-sm font-medium mb-2">{exp.company}</div>
              <div className="text-slate-500 text-sm leading-relaxed">{exp.description}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}