import { Helmet } from "react-helmet-async";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <>
      {/* SEO */}
      <Helmet>
        <title>{profile.name} | Portfolio</title>
        <meta
          name="description"
          content="Portfolio de développeur spécialisé en React, Intelligence Artificielle et DevOps."
        />
      </Helmet>

      {/* Contenu */}
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">
          Bonjour, je suis {profile.name}
        </h1>

        <p className="text-lg">
          {profile.role} basé à {profile.location}
        </p>

        <p>{profile.about}</p>

        <h2 className="text-xl font-semibold">Compétences :</h2>
        <ul className="list-disc pl-6">
          {profile.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>
    </>
  );
}