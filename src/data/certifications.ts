// Certifications - Asma Ait El Mahjoub
export type Certification = {
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
  skills?: string[];
  tags?: string[];
  status?: "active" | "expired" | "in-progress";
};

export const certifications: Certification[] = [
  {
    title: "CS50 : Introduction to Computer Science",
    issuer: "Harvard / edX",
    issueDate: "2025-01",
    skills: ["Algorithmique", "C", "Python", "SQL", "Web"],
    tags: ["Informatique", "Harvard"],
    status: "in-progress"
  },
  {
    title: "Hibernate & JPA",
    issuer: "MLIAEdu",
    issueDate: "2025-02",
    skills: ["Hibernate", "JPA", "Java", "ORM"],
    tags: ["Java", "Backend"],
    status: "active"
  },
  {
    title: "Développement JakartaEE : Spring Boot",
    issuer: "MLIAEdu",
    issueDate: "2025-03",
    skills: ["Spring Boot", "REST API", "Java"],
    tags: ["Java", "Backend"],
    status: "active"
  },
  {
    title: "Développement Front-End moderne avec React",
    issuer: "MLIAEdu",
    issueDate: "2025-03",
    skills: ["React", "useState", "useEffect", "Router"],
    tags: ["React", "Frontend"],
    status: "active"
  }
];