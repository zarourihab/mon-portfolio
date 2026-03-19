import { Button } from "@/components/ui/button"

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-10 py-4 bg-white/80 backdrop-blur-md border-b sticky top-0 z-50">
      <div className="text-xl font-bold text-indigo-600">LST<span className="text-slate-900">SIR.</span></div>
      <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
        <a href="#" className="hover:text-indigo-600 transition-colors">Accueil</a>
        <a href="#projects" className="hover:text-indigo-600 transition-colors">Projets</a>
        <a href="#skills" className="hover:text-indigo-600 transition-colors">Compétences</a>
      </div>
      <Button variant="default" className="bg-indigo-600">Contact</Button>
    </nav>
  )
}