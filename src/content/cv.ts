/** Public CV copy. */

export type Locale = "ru" | "en";

export type Project = {
  id: string;
  name: string;
  href: string;
  linkLabel: string;
  summary: string;
};

export type CvContent = {
  meta: { title: string; description: string };
  name: string;
  role: string;
  languageLabel: string;
  nav: {
    about: string;
    experience: string;
    projects: string;
    skills: string;
    contact: string;
  };
  about: {
    lead: string;
    paragraphs: string[];
  };
  experience: {
    title: string;
    jobs: {
      company: string;
      href?: string;
      role: string;
      dates: string;
      place?: string;
      paragraphs: string[];
    }[];
  };
  projects: {
    title: string;
    items: Project[];
  };
  skills: {
    title: string;
    items: { title: string; summary: string }[];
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

const doseAppStoreUrl = "https://apps.apple.com/ru/app/dose/id6758340388";

const projectDetails = {
  autodoc: {
    id: "exam-autodoc",
    name: "News Autodoc",
    href: "https://github.com/alanvovan/exam-autodoc",
    linkLabel: "GitHub",
  },
  movieSearch: {
    id: "movie-search",
    name: "OKINO",
    href: "https://github.com/alanvovan/moviesearch",
    linkLabel: "GitHub",
  },
  dose: {
    id: "dose",
    name: "DOSE",
    href: doseAppStoreUrl,
    linkLabel: "App Store",
  },
};

export const cv: Record<Locale, CvContent> = {
  ru: {
    meta: {
      title: "Алан Виштунц, iOS-разработчик",
      description: "Алан Виштунц, iOS-разработчик. Москва.",
    },
    name: "Алан Виштунц",
    role: "iOS-разработчик",
    languageLabel: "Язык",
    nav: {
      about: "Обо мне",
      experience: "Опыт",
      projects: "Проекты",
      skills: "Навыки",
      contact: "Контакт",
    },
    about: {
      lead: "В разработке меня больше всего увлекают задачи, которые я раньше не решал.",
      paragraphs: [
        "Продолжаю учиться на собственных проектах. Когда не знаю, как реализовать функцию, углубляюсь в тему и проверяю идеи в коде. Меня мотивирует момент, когда решение наконец начинает работать.",
      ],
    },
    experience: {
      title: "Опыт",
      jobs: [
        {
          company: "DOSE",
          href: doseAppStoreUrl,
          role: "iOS-разработчик",
          dates: "Ноябрь 2025 — сейчас",
          paragraphs: [
            "Создал DOSE для себя, когда работал барменом. Приложение помогает пересчитывать рецепты под нужный объём, рассчитывать себестоимость, вести учёт заготовок и списывать сырьё. Для команд добавил учёт закупок, внутренние новости и права доступа.",
            "Опубликовал DOSE в App Store и сам искал первых пользователей. Сейчас о приложении узнают по рекомендациям. Им пользуются 12 заведений в Москве, Санкт-Петербурге и Волгограде.",
          ],
        },
        {
          company: "RUSHEV",
          role: "iOS-разработчик",
          dates: "Сентябрь 2025 – Декабрь 2025",
          paragraphs: [
            "Разрабатывал iOS-приложение маркетплейса бижутерии. Реализовал каталог, корзину, оформление заказов и новостную ленту. Интегрировал API СДЭК для отслеживания доставки. К декабрю 2025 года добавил новогодний адвент-календарь.",
          ],
        },
      ],
    },
    projects: {
      title: "Pet проекты",
      items: [
        {
          ...projectDetails.dose,
          summary:
            "iOS-приложение для баров и ресторанов. Хранит рецепты, пересчитывает порции и помогает вести учёт заготовок и закупок.",
        },
        {
          ...projectDetails.autodoc,
          summary:
            "Реализовал новостную ленту для приложения Autodoc с фильтрацией по категориям и просмотром статей. Адаптировал интерфейс для iPhone и iPad, добавил поддержку iPhone Duo.",
        },
        {
          ...projectDetails.movieSearch,
          summary:
            "iOS-приложение, которое помогает выбрать фильм на вечер. При первом запуске пользователь отмечает, что ему нравится, а дальше лента подстраивается под его оценки и действия. На карточке виден процент совпадения со вкусом. Добавил поиск по каталогу TMDB, трейлеры и кинотеку со списками запланированных и просмотренных фильмов.",
        },
      ],
    },
    skills: {
      title: "Навыки",
      items: [
        {
          title: "Нативная iOS-разработка",
          summary:
            "Swift 6, SwiftUI и UIKit. Адаптивные интерфейсы для iPhone и iPad, архитектура MVVM, поддержка Dynamic Type.",
        },
        {
          title: "Асинхронность и сеть",
          summary:
            "Swift Concurrency (async/await, actor) и REST API на URLSession. Пагинация, отмена запросов, повтор при временных сбоях и кэширование изображений.",
        },
        {
          title: "Данные и синхронизация",
          summary:
            "Моделирование и миграции данных в SwiftData. Офлайн-синхронизация в Cloud Firestore и разграничение доступа по ролям через Firebase Security Rules.",
        },
        {
          title: "Интеграции iOS",
          summary:
            "Push-уведомления через APNs и переходы по deep links. Встроенные покупки и восстановление через StoreKit 2, проверка сценария возврата.",
        },
        {
          title: "Тестирование и релизы",
          summary:
            "Swift Testing и XCTest, подмена сетевых ответов через URLProtocol, проверки прав доступа в Firebase Emulator. Проверка на устройствах и подготовка сборок для TestFlight.",
        },
      ],
    },
    contact: {
      label: "Контакт",
      body: "Готов к сотрудничеству и полной отдаче.",
      email: "sosavishtunts@gmail.com",
      links: [
        { label: "Telegram", href: "https://t.me/avishtunts" },
        { label: "GitHub", href: "https://github.com/alanvovan" },
        { label: "DOSE", href: doseAppStoreUrl },
      ],
    },
    footer: {
      place: "Москва",
    },
  },
  en: {
    meta: {
      title: "Alan Vishtunts, iOS developer",
      description: "Alan Vishtunts, iOS developer. Moscow.",
    },
    name: "Alan Vishtunts",
    role: "iOS developer",
    languageLabel: "Language",
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
    },
    about: {
      lead: "What I enjoy most about development is taking on problems I haven’t solved before.",
      paragraphs: [
        "I keep learning through my own projects. When I’m unsure how to build a feature, I dig into the problem and test my ideas in code. The moment the solution finally works is what motivates me.",
      ],
    },
    experience: {
      title: "Experience",
      jobs: [
        {
          company: "DOSE",
          href: doseAppStoreUrl,
          role: "iOS developer",
          dates: "November 2025 — present",
          paragraphs: [
            "I originally built DOSE for myself while working as a bartender. It helps bar teams scale recipes, calculate costs, track prep batches, and deduct ingredients from inventory. I also added purchasing, team news, and staff access controls.",
            "I published DOSE on the App Store and reached out to its first users myself. People now discover it through word of mouth. Twelve venues in Moscow, Saint Petersburg, and Volgograd use the app.",
          ],
        },
        {
          company: "RUSHEV",
          role: "iOS developer",
          dates: "September 2025 – December 2025",
          paragraphs: [
            "Developed an iOS marketplace app for fashion jewelry. Built the product catalog, cart, order placement, and news feed. Integrated delivery tracking through the CDEK API. Added a New Year’s advent calendar by December 2025.",
          ],
        },
      ],
    },
    projects: {
      title: "Pet projects",
      items: [
        {
          ...projectDetails.dose,
          summary:
            "An iOS app for bars and restaurants to store recipes, scale portions, and track prep and purchasing.",
        },
        {
          ...projectDetails.autodoc,
          summary:
            "Built the Autodoc app’s news feed with category filters and full articles. Adapted the interface for iPhone and iPad, including support for iPhone Duo.",
        },
        {
          ...projectDetails.movieSearch,
          summary:
            "An iOS app for finding a film to watch. Users share their tastes during onboarding, and the feed adapts to their ratings and activity. Each film card shows a match percentage. The app also includes TMDB catalog search, trailers, and a personal library for films users plan to watch or have already seen.",
        },
      ],
    },
    skills: {
      title: "Skills",
      items: [
        {
          title: "Native iOS development",
          summary:
            "Swift 6, SwiftUI, and UIKit. Adaptive iPhone and iPad layouts, MVVM architecture, and support for Dynamic Type.",
        },
        {
          title: "Concurrency and networking",
          summary:
            "Swift Concurrency (async/await, actor) and REST API integration with URLSession. Pagination, request cancellation, retries for transient failures, and image caching.",
        },
        {
          title: "Data and synchronization",
          summary:
            "Data modeling and migrations with SwiftData. Offline sync with Cloud Firestore and role-based access enforced by Firebase Security Rules.",
        },
        {
          title: "iOS integrations",
          summary:
            "Push notifications via APNs and deep linking. In-app purchases and restoration with StoreKit 2, plus refund scenario testing.",
        },
        {
          title: "Testing and releases",
          summary:
            "Swift Testing and XCTest, network stubs with URLProtocol, and access checks in the Firebase Emulator. On-device testing and TestFlight builds.",
        },
      ],
    },
    contact: {
      label: "Contact",
      body: "Ready to collaborate and fully commit.",
      email: "sosavishtunts@gmail.com",
      links: [
        { label: "Telegram", href: "https://t.me/avishtunts" },
        { label: "GitHub", href: "https://github.com/alanvovan" },
        { label: "DOSE", href: doseAppStoreUrl },
      ],
    },
    footer: {
      place: "Moscow",
    },
  },
};
