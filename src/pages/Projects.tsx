// Page Projets - Asma Ait El Mahjoub
import { projects } from "@/data/projects";
import { Helmet } from "react-helmet-async";

export default function Projects() {
  return (
    <section className="grid gap-6">
      <Helmet><title>Projets — Asma Ait Elmahjoub</title></Helmet>
      <h2 className="text-2xl font-semibold">Mes Projets</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
        {projects.map((p) => (
          <article key={p.title} className="border rounded-2xl p-5 hover:shadow-md transition">
            <div className="flex items-start justify-between">
              <h3 className="font-semibold text-lg">{p.title}</h3>
              {p.period && <span className="text-xs text-muted-foreground">{p.period}</span>}
            </div>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{p.summary}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="bg-secondary text-secondary-foreground px-2 py-1 rounded-full text-xs">
                  {t}
                </span>
              ))}
            </div>
            {p.repo && (
              <div className="mt-4">
                <a className="text-sm underline hover:opacity-70" href={p.repo} target="_blank" rel="noreferrer">
                  Code source
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}