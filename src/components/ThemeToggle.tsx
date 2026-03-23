// Toggle Dark Mode - Asma Ait El Mahjoub
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark" ||
    (!localStorage.getItem("theme") && window.matchMedia("(prefers-color-scheme: dark)").matches)
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <button
      className="border rounded-xl px-3 py-1 text-sm hover:bg-accent"
      onClick={() => setDark(!dark)}
      aria-label="Basculer le theme"
    >
      {dark ? "Light" : "Dark"}
    </button>
  );
}