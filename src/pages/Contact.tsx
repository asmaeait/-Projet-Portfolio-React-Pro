// Page Contact - Asma Ait El Mahjoub
import { profile } from "@/data/profile";
import { Helmet } from "react-helmet-async";
import { useState } from "react";

export default function Contact() {
  const [envoye, setEnvoye] = useState(false);

  return (
    <section className="grid gap-6 max-w-xl">
      <Helmet><title>Contact — Asma Ait Elmahjoub</title></Helmet>
      <h2 className="text-2xl font-semibold">Me contacter</h2>

      <div className="grid gap-3">
        <a href={`mailto:${profile.email}`}
           className="border rounded-2xl p-4 hover:bg-accent transition flex items-center gap-3">
          <span className="text-lg">📧</span>
          <div>
            <p className="text-sm font-medium">Email</p>
            <p className="text-sm text-muted-foreground">{profile.email}</p>
          </div>
        </a>
        {profile.socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
             className="border rounded-2xl p-4 hover:bg-accent transition flex items-center gap-3">
            <span className="text-lg">{s.label === "GitHub" ? "🐙" : "💼"}</span>
            <div>
              <p className="text-sm font-medium">{s.label}</p>
              <p className="text-sm text-muted-foreground">{s.href}</p>
            </div>
          </a>
        ))}
      </div>

      <div className="border rounded-2xl p-5">
        <h3 className="font-semibold mb-4">Envoyer un message</h3>
        {envoye ? (
          <p className="text-green-600 text-sm">Message envoye ! Je vous repondrai bientot.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setEnvoye(true); }} className="grid gap-3">
            <input type="text" placeholder="Votre nom" required
                   className="border rounded-xl px-3 py-2 text-sm bg-background w-full" />
            <input type="email" placeholder="Votre email" required
                   className="border rounded-xl px-3 py-2 text-sm bg-background w-full" />
            <textarea placeholder="Votre message" required rows={4}
                      className="border rounded-xl px-3 py-2 text-sm bg-background w-full resize-none" />
            <button type="submit"
                    className="bg-primary text-primary-foreground px-4 py-2 rounded-xl text-sm hover:opacity-90">
              Envoyer
            </button>
          </form>
        )}
      </div>
    </section>
  );
}