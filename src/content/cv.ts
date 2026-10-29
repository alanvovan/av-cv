/** Public CV copy. Skill names are shared and not translated. */

export type Locale = "ru" | "en";

export type SkillLevel = 1 | 2 | 3 | 4 | 5;

export type SkillAxis = {
  name: string;
  level: SkillLevel;
};

export type SkillDiagram = {
  id: "ios" | "web" | "ai";
  title: string;
  axes: SkillAxis[];
  tags: string[];
};

export type CvContent = {
  meta: { title: string; description: string };
  name: string;
  role: string;
  languageLabel: string;
  nav: {
    experience: string;
    skills: string;
    contact: string;
  };
  experience: {
    title: string;
    jobs: {
      company: string;
      href?: string;
      role: string;
      dates: string;
      place?: string;
      summary: string;
    }[];
  };
  skills: {
    title: string;
    diagrams: SkillDiagram[];
  };
  contact: {
    label: string;
    body: string;
    email: string;
    links: { label: string; href: string }[];
  };
  footer: {
    place: string;
  };
};

const diagrams: SkillDiagram[] = [
  {
    id: "ios",
    title: "iOS",
    axes: [
      { name: "Swift", level: 4 },
      { name: "SwiftUI", level: 4 },
      { name: "Firebase", level: 4 },
      { name: "Xcode", level: 3 },
      { name: "TestFlight", level: 3 },
      { name: "UIKit", level: 2 },
    ],
    tags: ["Git", "Swift Concurrency", "Combine", "Codable", "Swift Package Manager", "APNs"],
  },
  {
    id: "web",
    title: "Web",
    axes: [
      { name: "TypeScript", level: 4 },
      { name: "React", level: 4 },
      { name: "Next.js", level: 4 },
      { name: "Tailwind CSS", level: 4 },
      { name: "Node.js", level: 3 },
      { name: "Motion", level: 3 },
      { name: "GSAP", level: 3 },
    ],
    tags: [],
  },
  {
    id: "ai",
    title: "AI",
    axes: [
      { name: "Cursor", level: 5 },
      { name: "Claude", level: 4 },
      { name: "MCP", level: 4 },
      { name: "Agents", level: 4 },
      { name: "OpenAI", level: 2 },
      { name: "Gemini", level: 2 },
    ],
    tags: [],
  },
];

export const cv: Record<Locale, CvContent> = {
  ru: {
    meta: {
      title: "Алан Виштунц — iOS-разработчик, junior+",
      description: "Алан Виштунц — iOS-разработчик, junior+. Москва.",
    },
    name: "Алан Виштунц",
    role: "iOS-разработчик, junior+",
    languageLabel: "Язык",
    nav: {
      experience: "Опыт",
      skills: "Навыки",
      contact: "Контакт",
    },
    experience: {
      title: "Опыт",
      jobs: [
        {
          company: "DOSE",
          href: "https://apps.apple.com/ru/app/dose/id6758340388",
          role: "iOS-разработчик",
          dates: "Ноябрь 2025 — сейчас",
          place: "Москва",
          summary:
            "Собственное приложение для баров и ресторанов: рецепты, расчёт порций, заготовки, закупки, новости и права доступа. Клиент на SwiftUI, данные на Firebase, публикация в App Store. Им пользуются 12 заведений в Москве, Санкт-Петербурге и Волгограде.",
        },
        {
          company: "RUSHEV",
          role: "Фронтенд- и бэкенд-разработчик",
          dates: "Сентябрь 2025 — ноябрь 2025",
          summary: "Telegram WebApp интернет-магазина бижутерии: фронтенд и бэкенд.",
        },
      ],
    },
    skills: {
      title: "Навыки",
      diagrams,
    },
    contact: {
      label: "Контакт",
      body: "Удобнее всего написать в Telegram.",
      email: "sosavishtunts@gmail.com",
      links: [
        { label: "Telegram", href: "https://t.me/avishtunts" },
        { label: "GitHub", href: "https://github.com/alanvovan" },
        { label: "DOSE", href: "https://apps.apple.com/ru/app/dose/id6758340388" },
      ],
    },
    footer: {
      place: "Москва",
    },
  },
  en: {
    meta: {
      title: "Alan Vishtunts — iOS developer, junior+",
      description: "Alan Vishtunts — iOS developer, junior+. Moscow.",
    },
    name: "Alan Vishtunts",
    role: "iOS developer, junior+",
    languageLabel: "Language",
    nav: {
      experience: "Experience",
      skills: "Skills",
      contact: "Contact",
    },
    experience: {
      title: "Experience",
      jobs: [
        {
          company: "DOSE",
          href: "https://apps.apple.com/ru/app/dose/id6758340388",
          role: "iOS developer",
          dates: "November 2025 — present",
          place: "Moscow",
          summary:
            "My own app for bars and restaurants: recipes, portion math, prep, purchasing, team news, and access rights. SwiftUI client, Firebase backend, published on the App Store. Used by 12 venues in Moscow, Saint Petersburg, and Volgograd.",
        },
        {
          company: "RUSHEV",
          role: "Frontend and backend developer",
          dates: "September 2025 — November 2025",
          summary: "Telegram WebApp for a jewelry shop: frontend and backend.",
        },
      ],
    },
    skills: {
      title: "Skills",
      diagrams,
    },
    contact: {
      label: "Contact",
      body: "Telegram is the easiest way to reach me.",
      email: "sosavishtunts@gmail.com",
      links: [
        { label: "Telegram", href: "https://t.me/avishtunts" },
        { label: "GitHub", href: "https://github.com/alanvovan" },
        { label: "DOSE", href: "https://apps.apple.com/ru/app/dose/id6758340388" },
      ],
    },
    footer: {
      place: "Moscow",
    },
  },
};
