import type { Vacancy } from "../entities/vacancy/model/types";

export const mockVacancies: Vacancy[] = [
  {
    id: "1",
    title: "Frontend-разработчик",
    companyName: "TechNova",
    city: "Москва",
    salaryFrom: 120000,
    salaryTo: 180000,
    experience: "oneToThree",
    employment: "hybrid",
    skills: ["React", "TypeScript", "Ant Design"],
    description:
      "Разработка интерфейсов личного кабинета, работа с дизайн-системой и продуктовой командой.",
    publishedAt: "2026-05-20",
  },
  {
    id: "2",
    title: "Junior React Developer",
    companyName: "Digital Wave",
    city: "Санкт-Петербург",
    salaryFrom: 80000,
    salaryTo: 120000,
    experience: "noExperience",
    employment: "remote",
    skills: ["React", "JavaScript", "CSS"],
    description:
      "Помощь в разработке клиентских интерфейсов, исправление UI-багов и участие в код-ревью.",
    publishedAt: "2026-05-18",
  },
  {
    id: "3",
    title: "TypeScript Frontend Engineer",
    companyName: "FinCore",
    city: "Москва",
    salaryFrom: 180000,
    salaryTo: 260000,
    experience: "threeToSix",
    employment: "fullTime",
    skills: ["TypeScript", "React", "REST API"],
    description:
      "Разработка сложных интерфейсов для финансовой платформы, оптимизация производительности и поддержка архитектуры.",
    publishedAt: "2026-05-15",
  },
  {
    id: "4",
    title: "Junior React Developer",
    companyName: "Умскул",
    city: "Казань",
    salaryFrom: 85000,
    salaryTo: 130000,
    experience: "noExperience",
    employment: "remote",
    skills: ["React", "JavaScript", "CSS"],
    description:
      "Помощь в разработке клиентских интерфейсов, исправление UI-багов и участие в код-ревью.",
    publishedAt: "2026-05-05",
  },
  {
    id: "5",
    title: "TypeScript Frontend Engineer",
    companyName: "ЧерниковкаTech",
    city: "Уфа",
    experience: "threeToSix",
    employment: "fullTime",
    skills: ["TypeScript", "React", "REST API"],
    description:
      "Разработка сложных интерфейсов для финансовой платформы, оптимизация производительности и поддержка архитектуры.",
    publishedAt: "2026-05-13",
  },
];
