import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function Contact() {
  const handleForm = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Merci ! Votre message a été simulé. (Besoin d'un backend pour l'envoi réel)");
  };

  return (
    <section className="py-12 max-w-5xl mx-auto px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Contactez-moi</h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto">
          Je suis ouvert aux opportunités de stage, de collaboration ou simplement pour discuter de technologie.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Formulaire de contact */}
        <Card className="shadow-sm border-slate-200">
          <CardHeader>
            <CardTitle>Envoyez un message</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleForm}>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Nom complet</label>
                <input type="text" className="w-full p-3 rounded-lg border bg-slate-50 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="Votre nom" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Email</label>
                <input type="email" className="w-full p-3 rounded-lg border bg-slate-50 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="nom@exemple.com" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Message</label>
                <textarea className="w-full p-3 rounded-lg border bg-slate-50 focus:ring-2 focus:ring-indigo-500 outline-none transition-all h-32" placeholder="Comment puis-je vous aider ?" required></textarea>
              </div>
              <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-6 rounded-xl shadow-lg shadow-indigo-200 transition-all">
                Envoyer le message
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Informations de contact directes */}
        <div className="flex flex-col justify-center space-y-6">
          <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-indigo-500 transition-colors">
            <h3 className="font-bold text-slate-900 mb-2">Email direct</h3>
            <p className="text-slate-500 mb-4 text-sm italic">Pour une réponse rapide :</p>
            <a href="mailto:votre-email@gmail.com" className="text-indigo-600 font-bold text-lg hover:underline">
              rihab.zarou@gmail.com
            </a>
          </div>

          <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-indigo-500 transition-colors">
            <h3 className="font-bold text-slate-900 mb-2">Réseaux Professionnels</h3>
            <div className="flex gap-4">
              <Button variant="outline" className="flex-1 rounded-xl" asChild>
                <a href="https://linkedin.com/in/votre-profil" target="_blank">LinkedIn</a>
              </Button>
              <Button variant="outline" className="flex-1 rounded-xl" asChild>
                <a href="https://github.com/zarourihab/ecoshop" target="_blank">GitHub</a>
              </Button>
            </div>
          </div>

          <div className="p-6 bg-indigo-600 rounded-2xl text-white shadow-xl shadow-indigo-100">
            <h3 className="font-bold mb-2 italic">RABAT</h3>
            <p className="opacity-90">Marrakech, Maroc (FST - Cadi Ayyad)</p>
          </div>
        </div>
      </div>
    </section>
  )
}