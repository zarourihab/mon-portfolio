import { Helmet } from "react-helmet-async";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <>
      {/* SEO */}
      <Helmet>
        <title>Projets | Mon Portfolio</title>
        <meta
          name="description"
          content="Découvrez mes projets en React, Node.js et IA."
        />
      </Helmet>

      {/* Contenu */}
      <section className="py-10 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 border-l-4 border-indigo-600 pl-4">
          Projets
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <article
              key={p.title}
              className="group border rounded-2xl p-5 bg-white shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
            >
              <h3 className="font-bold text-lg text-slate-800 group-hover:text-indigo-600 transition-colors">
                {p.title}
              </h3>

              <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                {p.summary}
              </p>

              {/* Tags */}
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold uppercase rounded border border-slate-200"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="mt-6 flex gap-4 text-sm font-medium">
                {p.link && (
                  <a
                    className="text-indigo-600 hover:underline flex items-center gap-1"
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Demo <span className="text-xs">↗</span>
                  </a>
                )}

                {p.repo && (
                  <a
                    className="text-slate-600 hover:underline flex items-center gap-1"
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Code <span className="text-xs">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}