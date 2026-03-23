// Page Certifications - Asma Ait El Mahjoub
import { certifications } from "@/data/certifications";
import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";

function mmYYYY(s: string) {
  const [y, m] = s.split("-");
  return `${m}/${y}`;
}

export default function CertificationsPage() {
  const [q, setQ] = useState("");

  const list = useMemo(
    () =>
      certifications
        .filter((c) =>
          [c.title, c.issuer, ...(c.tags ?? []), ...(c.skills ?? [])]
            .join(" ")
            .toLowerCase()
            .includes(q.toLowerCase())
        )
        .sort((a, b) => b.issueDate.localeCompare(a.issueDate)),
    [q]
  );

  return (
    <section className="grid gap-6">
      <Helmet><title>Certifications — Asma Ait Elmahjoub</title></Helmet>
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <h2 className="text-2xl font-semibold">Certifications</h2>
        <input
          placeholder="Filtrer (ex: React, Java)"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="border rounded-xl px-3 py-2 text-sm w-64 bg-background"
          aria-label="Filtrer les certifications"
        />
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
        {list.map((c) => (
          <article key={c.title} className="border rounded-2xl p-5 hover:shadow-md transition">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold leading-snug">{c.title}</h3>
              {c.status === "in-progress" && (
                <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full shrink-0">
                  En cours
                </span>
              )}
              {c.status === "active" && (
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full shrink-0">
                  Actif
                </span>
              )}
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              {c.issuer} • {mmYYYY(c.issueDate)}
            </p>
            {c.skills?.length ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {c.skills.map((s) => (
                  <span key={s} className="bg-secondary text-secondary-foreground px-2 py-1 rounded-full text-xs">
                    {s}
                  </span>
                ))}
              </div>
            ) : null}
            {c.credentialUrl && (
              <a className="mt-3 inline-block text-sm underline hover:opacity-70"
                 href={c.credentialUrl} target="_blank" rel="noreferrer">
                Voir le certificat
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}