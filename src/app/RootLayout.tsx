// Layout principal - Asma Ait El Mahjoub
import { Outlet, NavLink } from "react-router-dom";
import ThemeToggle from "@/components/ThemeToggle";

export default function RootLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b backdrop-blur bg-background/80">
        <nav className="mx-auto max-w-6xl flex items-center justify-between p-4">
          <NavLink to="/" className="font-bold text-lg">
            Asma Ait Elmahjoub
          </NavLink>
          <div className="flex items-center gap-4 text-sm">
            <NavLink to="/projects" className={({isActive}) => isActive ? "font-semibold underline" : "hover:underline"}>Projets</NavLink>
            <NavLink to="/experience" className={({isActive}) => isActive ? "font-semibold underline" : "hover:underline"}>Parcours</NavLink>
            <NavLink to="/education" className={({isActive}) => isActive ? "font-semibold underline" : "hover:underline"}>Formations</NavLink>
            <NavLink to="/certifications" className={({isActive}) => isActive ? "font-semibold underline" : "hover:underline"}>Certifications</NavLink>
            <NavLink to="/contact" className={({isActive}) => isActive ? "font-semibold underline" : "hover:underline"}>Contact</NavLink>
            <ThemeToggle />
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl p-6">
        <Outlet />
      </main>
      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Asma Ait Elmahjoub — Marrakech, Maroc
      </footer>
    </div>
  );
}