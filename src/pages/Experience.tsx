import { Helmet } from "react-helmet-async";

export default function Experience() {
  return (
    <section className="grid gap-6">
      <Helmet>
        <title>Parcours — Asma Ait Elmahjoub</title>
      </Helmet>
      <h2 className="text-2xl font-semibold">Parcours</h2>
      <div className="border rounded-2xl p-6 text-center">
        <p className="text-lg">A la recherche d'un stage</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Je suis actuellement en Licence Systemes Informatiques Repartis
          et je recherche un stage pour mettre en pratique mes competences.
        </p>
        <a
          href="mailto:asmaeaitelmahjoub5e@gmail.com"
          className="mt-4 inline-block bg-primary text-primary-foreground px-4 py-2 rounded-xl text-sm"
        >
          Me contacter pour un stage
        </a>
      </div>
    </section>
  );
}