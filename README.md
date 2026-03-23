# Portfolio React Pro — Asma Ait Elmahjoub

> Portfolio personnel deploye sur Vercel — Vite + TypeScript + Tailwind CSS + shadcn/ui

🌐 **Live** : [projet-portfolio-react-pro.vercel.app](https://projet-portfolio-react-pro.vercel.app)

---

## Technologies

| Tech | Usage |
|---|---|
| Vite + TypeScript | Build rapide et typage strict |
| Tailwind CSS | Styling utilitaire |
| shadcn/ui | Composants accessibles |
| React Router | Navigation SPA |
| React Helmet | SEO par page |
| Vercel | Deploiement CI/CD automatique |

---

## Pages

- **Home** — Presentation, competences, liens sociaux
- **Projets** — 4 projets avec tags, descriptions et dates
- **Parcours** — Recherche de stage
- **Formations** — Timeline Licence + DEUST
- **Certifications** — 4 certifications avec filtre et badges
- **Contact** — Email, GitHub, LinkedIn, formulaire

---

## Fonctionnalites

- Dark / Light mode toggle
- Navigation active surlignee
- Filtre certifications en temps reel
- Timeline formations
- Formulaire de contact
- SEO avec React Helmet
- Deploiement automatique sur push GitHub

---

## Installation locale

```bash
npm install
npm run dev
```

Build de production :
```bash
npm run build
npm run preview
```

---

## Structure

```
src/
├── app/
│   ├── router.tsx
│   └── RootLayout.tsx
├── components/
│   └── ThemeToggle.tsx
├── data/
│   ├── profile.ts
│   ├── projects.ts
│   ├── education.ts
│   └── certifications.ts
├── pages/
│   ├── Home.tsx
│   ├── Projects.tsx
│   ├── Experience.tsx
│   ├── Education.tsx
│   ├── Certifications.tsx
│   └── Contact.tsx
└── main.tsx
```

---

## Captures d'ecran

### Home
<img width="924" height="420" alt="tp9-1" src="https://github.com/user-attachments/assets/95c8ad53-be6e-451c-ad4c-902c8a2a3920" />

### Projets
<img width="846" height="450" alt="tp9-2" src="https://github.com/user-attachments/assets/5d28a9e7-d686-4e24-a28a-a023f5d49de5" />

### Parcours
<img width="871" height="325" alt="tp9-3" src="https://github.com/user-attachments/assets/03ae2057-2d12-4485-a214-ca6adbc5b0b3" />

### Formations
<img width="871" height="325" alt="tp9-3" src="https://github.com/user-attachments/assets/8d4c5e71-0984-4787-8bc0-0ab33a2af08e" />

### Certifications
<img width="812" height="378" alt="tp9-4" src="https://github.com/user-attachments/assets/fcccdfd3-518a-42b9-b988-f4e8152ef555" />



### Contact
<img width="887" height="462" alt="tp9-6" src="https://github.com/user-attachments/assets/909034dc-896d-454a-acef-67d14636abe9" />

