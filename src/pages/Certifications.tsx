import { Helmet } from "react-helmet-async";
import { certifications } from "@/data/certifications";

export default function CertificationsPage() {
  return (
    <>
      {/* SEO */}
      <Helmet>
        <title>Certifications | Mon Portfolio</title>
        <meta
          name="description"
          content="Liste de mes certifications en Cloud, DevOps et Kubernetes."
        />
      </Helmet>

      {/* Contenu */}
      <div className="space-y-6 max-w-4xl mx-auto py-10">
        <h1 className="text-3xl font-bold border-l-4 border-indigo-600 pl-4">
          Mes Certifications
        </h1>

        <div className="grid gap-4">
          {certifications.map((c) => (
            <div
              key={c.title}
              className="border p-6 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow"
            >
              <h2 className="text-xl font-bold text-indigo-600">
                {c.title}
              </h2>

              <p className="text-slate-600 mt-1">
                Émise par :{" "}
                <span className="font-medium">{c.issuer}</span>
              </p>

              <p className="text-sm text-slate-400">
                Date : {c.issueDate}
              </p>

              {c.credentialUrl && (
                <a
                  href={c.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 text-sm font-bold text-indigo-500 hover:underline"
                >
                  Voir la certification →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}