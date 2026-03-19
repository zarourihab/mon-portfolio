import type { Certification } from "@/data/certifications";
import clsx from "clsx";

function mmYYYY(s: string) {
  const [y, m] = s.split("-");
  return `${m}/${y}`;
}

export default function CertificationCard({ c }: { c: Certification }) {
  const isExpired =
    c.status === "expired" || (c.expiryDate && c.expiryDate < c.issueDate);

  return (
    <article
      className={clsx(
        "border rounded-2xl p-4 hover:shadow transition bg-white dark:bg-gray-800",
        isExpired && "opacity-70"
      )}
      aria-label={`Certification ${c.title}`}
    >
      {/* Badge image */}
      {c.image && (
        <img
          src={c.image}
          alt={c.imageAlt ?? c.title}
          width={256}
          height={256}
          loading="lazy"
          className="w-24 h-24 object-contain rounded mb-3"
        />
      )}

      {/* Titre et émetteur */}
      <h3 className="font-semibold leading-snug">{c.title}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        {c.issuer} • {mmYYYY(c.issueDate)}
        {c.expiryDate ? ` → ${mmYYYY(c.expiryDate)}` : ""}
        {c.credentialId ? ` • ID ${c.credentialId}` : ""}
      </p>

      {/* Compétences */}
      {c.skills?.length && (
        <p className="mt-2 text-sm">Compétences : {c.skills.join(", ")}</p>
      )}

      {/* Actions et statut */}
      <div className="mt-3 flex items-center gap-3 text-sm">
        {c.credentialUrl && (
          <a
            className="underline text-indigo-600 hover:text-indigo-800"
            href={c.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Voir le certificat ${c.title}`}
          >
            Voir le certificat
          </a>
        )}
        {isExpired && <span className="text-red-500 font-semibold">Expirée</span>}
        {c.status === "revoked" && <span className="text-gray-500 font-semibold">Révoquée</span>}
      </div>
    </article>
  );
}