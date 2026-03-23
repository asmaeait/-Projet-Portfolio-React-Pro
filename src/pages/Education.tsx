import { Helmet } from "react-helmet-async";
import { education } from "@/data/education";

function fmt(s?: string) {
  if (!s) return "Present";
  const [y, m] = s.split("-");
  return `${m}/${y}`;
}

export default function EducationPage() {
  return (
    <section className="grid gap-6">
      <Helmet><title>Formations — Asma Ait Elmahjoub</title></Helmet>
      <h2 className="text-2xl font-semibold">Formations</h2>
      <ol className="relative border-s border-border">
        {education.map((edu) => (
          <li key={edu.school + edu.start} className="ms-6 pb-8">
            <div className="absolute -start-2 mt-1 w-4 h-4 rounded-full bg-primary border-2 border-background" />
            <h3 className="font-semibold text-lg">
              {edu.degree}{edu.field ? ` — ${edu.field}` : ""}
            </h3>
            <p className="text-sm font-medium">{edu.school}</p>
            <p className="text-sm text-muted-foreground mt-1">
              {fmt(edu.start)} — {fmt(edu.end)}
              {edu.location ? ` • ${edu.location}` : ""}
            </p>
            {edu.courses && edu.courses.length > 0 ? (
              <p className="mt-2 text-sm text-muted-foreground">
                Cours : {edu.courses.join(", ")}
              </p>
            ) : null}
            {edu.highlights && edu.highlights.length > 0 ? (
              <ul className="list-disc ms-5 mt-2 text-sm text-muted-foreground">
                {edu.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}