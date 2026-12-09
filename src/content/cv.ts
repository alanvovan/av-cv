/** Public CV copy. */

export type Locale = "ru" | "en";

export type Project = {
  id: string;
  name: string;
  href: string;
  linkLabel: string;
  summary: string;
  details: { title: string; summary: string }[];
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
    name: "Autodoc News",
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
      title: "Проекты",
      items: [
        {
          ...projectDetails.dose,
          summary: "iOS-приложение для баров и ресторанов. Начал с пересчёта рецептов, внедрил приложение в работу бара, протестировал с коллегами и выпустил в App Store. Это мой основной личный проект.",
          details: [
            {"title":"Техкарты и расчёты","summary":"Создание, редактирование, поиск, фильтры и архив. Коктейли, pre-batch и полуфабрикаты. Встроенные и собственные продукты, вложенные рецепты с раскрытием состава. Масштабирование под нужный выход, пересчёт единиц и расчёт себестоимости с указанием недостающих цен."},
            {"title":"Приготовление и хранение","summary":"Фото и инструкции, чек-лист ингредиентов, история коктейля, метод, бокал, лёд и гарниш. Минимальный запас, фасовка и температура, учёт приготовленных партий, списание ингредиентов, корректировка остатков и история изменений. Списки для пополнения и инвентаризации."},
            {"title":"Продукты и закупки","summary":"Каталог и собственные продукты с ценами, единицами и поставщиками. Общая корзина с добавлением из каталога или рецепта, вкладом каждого сотрудника, группировкой по поставщикам и копированием списка. Отметка заказанных продуктов и учёт прихода, в том числе неполного."},
            {"title":"Доступ и команда","summary":"Регистрация и вход по почте или через Apple, восстановление пароля и профиль. Коды приглашения, переключение между рабочими пространствами заведений, мастер-доступ и права на отдельные действия. Квоты и состояние подписки."},
            {"title":"Данные и уведомления","summary":"SwiftUI, Firebase Auth и Firestore. Обновление общих данных, чтение из кэша и очередь отдельных операций. Проверка сети и минимальной версии. Пуши через APNs и Firebase Cloud Messaging и переходы из уведомлений. Локализация, доступность и XCTest."},
            {"title":"Внутренние инструменты","summary":"Админка на macOS для управления заведениями, просмотра данных и аналитики. Cloud Functions на TypeScript и Firebase Storage. В репозитории также есть редактор публикаций и модуль достижений."},
          ],
        },
        {
          ...projectDetails.autodoc,
          summary: "Тестовое задание: новостная лента на UIKit для iPhone и iPad с данными из REST API Autodoc.",
          details: [
            {"title":"Лента и сеть","summary":"Подключил URLSession и декодирование JSON, проверку HTTP-ответов, постраничную загрузку, обновление жестом и фильтры. Добавил дозагрузку при редкой выдаче, исключение дублей, отмену устаревших запросов и повтор при ошибке."},
            {"title":"Статьи и изображения","summary":"Заголовок и обложка в UIKit, текст статьи в WKWebView. Добавил кэширование изображений и отдельный просмотр с увеличением для обложек и картинок внутри статьи."},
            {"title":"Вёрстка и адаптация","summary":"Auto Layout, UICollectionView, Diffable Data Source и Compositional Layout. Двухпанельный режим на iPad и отдельная логика раскладки для сгиба iPhone Duo."},
            {"title":"Metal и доступность","summary":"Когда начал изучать шейдеры, сделал анимацию логотипа Autodoc для заставки. Добавил поддержку Dynamic Type; при включённом «Уменьшении движения» заставка пропускается."},
            {"title":"Тесты","summary":"Написал тесты ленты и загрузки статьи на Swift Testing. Для сетевых сценариев подменял HTTP-ответы через URLProtocol."},
          ],
        },
        {
          ...projectDetails.movieSearch,
          summary: "Сделал OKINO для себя, чтобы быстрее выбирать фильм на вечер. В приложении можно листать карточки фильмов, как в Reels, сохранять интересные и вести список просмотренных. По действиям пользователя OKINO строит радар вкуса: диаграмму жанровых предпочтений.",
          details: [
            {"title":"Лента и каталог","summary":"Подключил TMDB API, поиск, дозагрузку карточек и подборки популярных, новых и высокооценённых фильмов. Внутри карточки есть описание, жанры, актёры, показатель совпадения со вкусом и трейлер."},
            {"title":"Кинотека","summary":"Списки «Посмотреть» и «Просмотренные», оценки и отзывы. Поиск и ручное добавление, фильтры по году, жанру, оценке и совпадению. Скрытые фильмы можно вернуть."},
            {"title":"Рекомендации","summary":"Разработал локальную модель: она обрабатывает историю действий, пересчитывает профиль вкуса и ранжирует фильмы. Можно настроить вкус при первом запуске или сбросить его, сохранив кинотеку."},
            {"title":"Хранение и тесты","summary":"SwiftUI, SwiftData, перенос данных из старого формата. Тесты логики рекомендаций, сигналов вкуса и жанровых групп на Swift Testing. Бесплатный публичный выпуск в планах."},
          ],
        },
      ],
    },
    skills: {
      title: "Навыки",
      items: [
        {"title":"Swift и Xcode","summary":"Optionals, протоколы и делегаты, generics, замыкания и слабые ссылки, обработка ошибок. Настройка проектов и схем сборки."},
        {"title":"SwiftUI","summary":"Переиспользуемые компоненты, управление состоянием, навигация, модальные экраны, жесты, собственные раскладки и диаграммы."},
        {"title":"UIKit и WebKit","summary":"Auto Layout и safe area, UICollectionView, Diffable Data Source, Compositional Layout, жизненный цикл экранов, split view, WKWebView и просмотр изображений с увеличением."},
        {"title":"Сеть","summary":"REST API, URLSession, HTTP, JSON, Codable и Decodable. Таймауты, повтор запросов, постраничная загрузка, дедупликация, предзагрузка и кэширование изображений."},
        {"title":"Асинхронность","summary":"async/await, Task и отмена задач, actor, MainActor и Combine. Защита от устаревших ответов и обработка потери сети."},
        {"title":"Архитектура и данные","summary":"MVVM, разделение интерфейса и слоя данных, передача зависимостей. SwiftData и перенос локальных данных, Firestore и подписки на изменения, кэш чтения и очереди отдельных операций."},
        {"title":"Аутентификация и облако","summary":"Firebase Auth, Sign in with Apple, Firestore Security Rules, Firebase Storage и Cloud Functions на TypeScript. Приглашения и права доступа, APNs и Firebase Cloud Messaging, переходы из уведомлений."},
        {"title":"Прикладная логика","summary":"Вложенные рецепты, масштабирование, конвертация единиц, себестоимость, складские операции и общие закупки. Локальная модель рекомендаций, журнал событий и визуализация предпочтений."},
        {"title":"Графика и доступность","summary":"Metal, MetalKit и шейдеры. Dynamic Type, Reduce Motion, локализация и адаптация интерфейса под разные экраны."},
        {"title":"Тесты и выпуск","summary":"XCTest, Swift Testing и подмена HTTP-ответов через URLProtocol. Git и GitHub: ветки, коммиты и pull requests. Swift Package Manager, тестирование с пользователями и публикация в App Store."},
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
      title: "Projects",
      items: [
        {
          ...projectDetails.dose,
          summary: "An iOS app for bars and restaurants. I started with recipe scaling, introduced it at the bar where I worked, tested it with colleagues, and released it on the App Store. It’s my main personal project.",
          details: [
            {"title":"Recipe cards and calculations","summary":"Create, edit, search, filter, and archive cocktails, pre-batches, and preparations. Use catalog items, custom products, and nested recipes with expandable ingredients. Scale to a target yield, convert units, and calculate costs while flagging missing prices."},
            {"title":"Preparation and stock","summary":"Photos, instructions, ingredient checklists, cocktail stories, and serving details. Track minimum stock, pack size, and temperature; record prepared batches, deduct ingredients, adjust stock, and view change history. Restocking and stocktaking lists."},
            {"title":"Products and purchasing","summary":"A catalog and custom products with prices, units, and suppliers. A shared cart with items added from the catalog or a recipe, individual contributions, supplier grouping, and a copyable list. Record orders and deliveries, including partial arrivals."},
            {"title":"Accounts and access","summary":"Email and Apple sign-in, password recovery, and profiles. Invite codes, venue switching, a master account, and action-level permissions. Subscription status and quotas."},
            {"title":"Data and notifications","summary":"SwiftUI, Firebase Auth, and Firestore. Shared updates, cached reads, and a queue for selected operations. Network and minimum-version checks. APNs and Firebase Cloud Messaging with navigation from notifications, localization, accessibility, and XCTest."},
            {"title":"Internal tools","summary":"A macOS admin app for venue management, data, and analytics. TypeScript Cloud Functions and Firebase Storage. The repository also includes a post editor and an achievements module."},
          ],
        },
        {
          ...projectDetails.autodoc,
          summary: "An Autodoc take-home assignment: a UIKit news feed for iPhone and iPad powered by Autodoc’s REST API.",
          details: [
            {"title":"Feed and networking","summary":"Integrated URLSession, JSON decoding, and HTTP status handling. Added pagination, pull-to-refresh, and filters, with extra page loading for sparse categories, duplicate removal, request cancellation, and retries."},
            {"title":"Articles and images","summary":"Native titles and covers, with article content in WKWebView. Added image caching and a separate zoomable viewer for covers and inline images."},
            {"title":"Layout","summary":"Auto Layout, UICollectionView, Diffable Data Source, and Compositional Layout. Added a two-pane iPad layout and hinge-aware logic for iPhone Duo."},
            {"title":"Metal and accessibility","summary":"While learning shaders, I used Metal to animate the Autodoc logo at launch. Added Dynamic Type support and skipped the intro when Reduce Motion was enabled."},
            {"title":"Testing","summary":"Wrote feed and article-loading tests with Swift Testing and stubbed HTTP responses using URLProtocol."},
          ],
        },
        {
          ...projectDetails.movieSearch,
          summary: "I built OKINO to spend less time choosing a film. It has a Reels-style film feed, a watchlist, and a history of watched films. An interactive taste radar shows the user’s genre preferences as they use the app.",
          details: [
            {"title":"Feed and catalog","summary":"Integrated the TMDB API, search, and incremental loading, with new, popular, and highly rated films alongside recommendations. Detail pages show descriptions, genres, cast, match scores, and trailers."},
            {"title":"Personal library","summary":"Watchlist and watched lists, ratings and reviews, manual additions, and filters by year, genre, rating, and match. Hidden films can be restored."},
            {"title":"Recommendations","summary":"Built an on-device model that uses activity history to update the taste profile and rank films. Users can set their tastes during onboarding or reset them without deleting the library."},
            {"title":"Storage and tests","summary":"SwiftUI, SwiftData, migration from the previous storage format, and Swift Testing coverage for recommendations, taste signals, and genre groups. A free public release is planned."},
          ],
        },
      ],
    },
    skills: {
      title: "Skills",
      items: [
        {"title":"Swift and Xcode","summary":"Optionals, protocols and delegates, generics, closures and weak references, error handling, project and build scheme configuration."},
        {"title":"SwiftUI","summary":"Reusable components, state management, navigation, sheets, gestures, custom layouts, and charts."},
        {"title":"UIKit and WebKit","summary":"Auto Layout and safe areas, UICollectionView, Diffable Data Source, Compositional Layout, view controller lifecycle, split views, WKWebView, and zoomable image viewing."},
        {"title":"Networking","summary":"REST APIs, URLSession, HTTP, JSON, Codable and Decodable, timeouts, retries, pagination, deduplication, prefetching, and image caching."},
        {"title":"Concurrency","summary":"async/await, Task and cancellation, actors, MainActor, and Combine. Handling stale responses and network loss."},
        {"title":"Architecture and data","summary":"MVVM, separate UI and data layers, dependency injection, SwiftData and local data migrations, Firestore subscriptions, cached reads, and queues for selected operations."},
        {"title":"Authentication and cloud","summary":"Firebase Auth, Sign in with Apple, Firestore Security Rules, Firebase Storage, and TypeScript Cloud Functions. Invites and permissions, APNs and Firebase Cloud Messaging, and notification navigation."},
        {"title":"Application logic","summary":"Nested recipes, scaling, unit conversion, cost calculation, inventory, and shared ordering. On-device recommendation models, event logs, and preference visualization."},
        {"title":"Graphics and accessibility","summary":"Metal, MetalKit, shaders, Dynamic Type, Reduce Motion, localization, and adaptive layouts."},
        {"title":"Testing and release","summary":"XCTest, Swift Testing, and HTTP stubs with URLProtocol. Git and GitHub: branches, commits, and pull requests. Swift Package Manager, user testing, and App Store publishing."},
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
