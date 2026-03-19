import Navbar from "./components/ui/Navbar"
import { Button } from "@/components/ui/button"
import { Card, CardTitle } from "@/components/ui/card"

export default function App() {
  // هادو هما المشاريع ديالك (تقدر تبدلهم بـ المعلومات الحقيقية)
  const projects = [
    {
      title: "SuiviProjet (Spring Boot)",
      desc: "Application full-stack pour la gestion des projets avec JPA/Hibernate.",
      tech: ["Java", "Spring Boot", "MySQL"]
    },
    {
      title: "tp-auth (React/Node)",
      desc: "Système d'authentification sécurisé avec JWT et Express.",
      tech: ["React", "Node.js", "MongoDB"]
    }
  ]

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* 1. Navbar */}
      <Navbar />

      {/* 2. Hero Section */}
      <header className="py-24 px-6 text-center max-w-4xl mx-auto">
        <h1 className="text-5xl font-extrabold tracking-tight mb-6">
          Étudiant en <span className="text-indigo-600">LST SIR</span> @ Cadi Ayyad
        </h1>
        <p className="text-xl text-slate-600 mb-10 leading-relaxed">
          Passionné par le développement Full-Stack, le Cloud et l'administration des réseaux.
        </p>
        <div className="flex justify-center gap-4">
          <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 px-8 py-6 text-lg">
            Voir mes projets
          </Button>
          <Button variant="outline" size="lg" className="px-8 py-6 text-lg">
            Mon CV
          </Button>
        </div>
      </header>

      {/* 3. Projects Section */}
      <main className="max-w-6xl mx-auto py-16 px-6" id="projects">
        <h2 className="text-3xl font-bold mb-10 border-l-4 border-indigo-600 pl-4">
          Mes Réalisations
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((p, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardTitle className="mb-4 text-indigo-600">{p.title}</CardTitle>
              <p className="text-slate-600 mb-6">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="bg-indigo-50 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full border border-indigo-100">
                    {t}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </main>

      {/* 4. Footer */}
      <footer className="py-12 text-center text-slate-400 text-sm border-t bg-white mt-20">
        © 2026 LST SIR Portfolio - Cadi Ayyad University
      </footer>
    </div>
  )
}