// Projets - Asma Ait El Mahjoub
export type Project = {
  title: string;
  period?: string;
  tags: string[];
  summary: string;
  link?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    title: "Système de Suivi de Projets",
    period: "Mars 2026",
    tags: ["Spring Boot", "React", "MySQL", "JWT"],
    summary: "Application web de gestion de projets avec suivi des phases, affectation d'employés, gestion documentaire et facturation. API REST avec gestion des rôles et authentification JWT.",
    repo: "https://github.com/asmaeait"
  },
  {
    title: "Application Desktop de Gestion de Parking",
    period: "Fév. 2026",
    tags: ["Java Swing", "MySQL", "JDBC"],
    summary: "Application desktop de gestion de stationnement avec enregistrement automatique des entrées/sorties, authentification sécurisée et graphiques statistiques via JFreeChart.",
    repo: "https://github.com/asmaeait"
  },
  {
    title: "Plateforme de Blog Collaboratif",
    period: "Déc. 2025",
    tags: ["Laravel", "PHP", "MySQL", "MVC"],
    summary: "Application blog multi-utilisateurs avec authentification, contrôle d'accès par rôles (auteur/lecteur) et schéma de base de données normalisé.",
    repo: "https://github.com/asmaeait"
  },
  {
    title: "TP React — To-Do List Interactive",
    period: "Mars 2026",
    tags: ["React", "useState", "CSS"],
    summary: "Application To-Do List avec ajout, suppression, modification et filtrage des tâches. Réalisée dans le cadre du cours Développement Front-End React.",
    repo: "https://github.com/asmaeait"
  }
];