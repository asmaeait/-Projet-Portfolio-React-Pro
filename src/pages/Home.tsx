// Page Home - Asma Ait El Mahjoub
import { profile } from "@/data/profile";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function Home() {
  return (
    <section className="grid gap-10 md:grid-cols-2 items-center py-10">
      <Helmet>
        <title>{profile.name} — Portfolio</title>
        <meta name="description" content={profile.about} />
      </Helmet>

      <div>
        <h1 className="text-4xl md:text-5xl font-bold">{profile.name}</h1>
        <p className="mt-2 text-xl text-muted-foreground">{profile.role}</p>
        <p className="mt-1 text-sm text-muted-foreground">{profile.location}</p>
        <p className="mt-4 text-muted-foreground leading-relaxed">{profile.about}</p>

        <div className="mt-6 flex gap-3 flex-wrap">
          <Link to="/projects" className="bg-primary text-primary-foreground px-4 py-2 rounded-xl text-sm hover:opacity-90">
            Voir mes projets
          </Link>
          <Link to="/contact" className="border px-4 py-2 rounded-xl text-sm hover:bg-accent">
            Me contacter
          </Link>
          {profile.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
               className="border px-4 py-2 rounded-xl text-sm hover:bg-accent">
              {s.label}
            </a>
          ))}
        </div>

        <div className="mt-8">
          <p className="text-sm font-semibold mb-3">Compétences</p>
          <div className="flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <span key={skill} className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-4">
        <div className="w-48 h-48 rounded-full border-4 border-primary bg-accent flex items-center justify-center text-5xl font-bold text-primary">
          AA
        </div>
        <div className="text-center">
          <p className="text-sm text-muted-foreground">{profile.email}</p>
          <p className="text-sm text-muted-foreground">{profile.phone}</p>
        </div>
      </div>
    </section>
  );
}