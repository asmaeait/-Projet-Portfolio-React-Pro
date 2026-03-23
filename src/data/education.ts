// Formation - Asma Ait El Mahjoub
export type Education = {
  school: string;
  degree: string;
  field?: string;
  location?: string;
  start: string;
  end?: string;
  courses?: string[];
  highlights?: string[];
};

export const education: Education[] = [
  {
    school: "Faculté des Sciences et Techniques",
    degree: "Licence",
    field: "Systèmes Informatiques Répartis",
    location: "Marrakech, Maroc",
    start: "2025-09",
    courses: ["Développement Web", "SGBDR", "POO", "Java Spring", "UML", "Réseaux Informatiques", "Architecture Logicielle"],
    highlights: ["En cours", "Spécialisation en développement full-stack"]
  },
  {
    school: "Faculté des Sciences et Techniques",
    degree: "DEUST",
    field: "Mathématiques, Physique & Informatique",
    location: "Marrakech, Maroc",
    start: "2023-09",
    end: "2025-06",
    highlights: ["Solide base analytique en mathématiques et informatique"]
  }
];