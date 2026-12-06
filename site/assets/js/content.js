/*
 * content.js - ALL website text and data lives here (content separate from presentation).
 * Edit this file to change what the site says. Keep the three languages (kk, ru, en) in sync:
 * `node tools/check.mjs` fails if a key is missing in one language.
 *
 * Writing rule for this project: use the plain hyphen "-" (never long dashes).
 */

/* ---------- 1. Settings and data that are the same in every language ---------- */
window.SITE = {
  // Contact links. Leave a value "" to hide it. Use a university or public email, never a private one.
  contact: {
    email: "ami_sabit@kbtu.kz",            // e.g. "a_sabit@kbtu.kz" - REQUIRED before launch (check.mjs warns while empty)
    github: "https://github.com/gitAMN07",           // e.g. "https://github.com/your-name"
    linkedin: "",         // e.g. "https://www.linkedin.com/in/your-name"
    telegram: ""          // e.g. "https://t.me/your_name" (optional)
  },

  // Set to true after you compared the subject list below with your real transcript.
  subjectsVerified: true,

  // Your own photos. Put the files into site/assets/img/ with exactly these names.
  // Until a file exists, the site shows an empty labelled frame in its place.
  myPhotos: {
    portrait: "assets/img/amina-portrait.jpg",
    kbtu: "assets/img/amina-kbtu.jpg",
    school: "assets/img/amina-school.jpg",
    chess: "assets/img/amina-chess.jpg",
    teaching: "assets/img/amina-teaching.jpg",
    project: "assets/img/website-screenshot.jpg"
  },

  // Real photographs from Wikimedia Commons (no AI images). Credits are shown on the site.
  stock: {
    kbtu: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Kazakh-British_Technical_University%2C_Almaty_%28P1180218%29.jpg/1280px-Kazakh-British_Technical_University%2C_Almaty_%28P1180218%29.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Kazakh-British_Technical_University,_Almaty_(P1180218).jpg",
      author: "Matti Blume", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
    },
    karaganda: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/%D0%9A%D0%B0%D1%80%D0%B0%D0%B3%D0%B0%D0%BD%D0%B4%D0%B0%2C%D0%94%D0%9A_%D0%93%D0%BE%D1%80%D0%BD%D1%8F%D0%BA%D0%BE%D0%B2.jpg/960px-%D0%9A%D0%B0%D1%80%D0%B0%D0%B3%D0%B0%D0%BD%D0%B4%D0%B0%2C%D0%94%D0%9A_%D0%93%D0%BE%D1%80%D0%BD%D1%8F%D0%BA%D0%BE%D0%B2.jpg",
      page: "https://commons.wikimedia.org/wiki/File:%D0%9A%D0%B0%D1%80%D0%B0%D0%B3%D0%B0%D0%BD%D0%B4%D0%B0,%D0%94%D0%9A_%D0%93%D0%BE%D1%80%D0%BD%D1%8F%D0%BA%D0%BE%D0%B2.jpg",
      author: "Akbopekulash", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    chess: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Chess_board_3.jpg/960px-Chess_board_3.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Chess_board_3.jpg",
      author: "Amina Sabit", license: "own photo", licenseUrl: "",
    },
    books: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Library_stacks_of_books_and_bookshelf.jpg/1280px-Library_stacks_of_books_and_bookshelf.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Library_stacks_of_books_and_bookshelf.jpg",
      author: "Shixart1985", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/"
    },
    servers: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/PDC_server_room.jpg/1280px-PDC_server_room.jpg",
      page: "https://commons.wikimedia.org/wiki/File:PDC_server_room.jpg",
      author: "Esquilo", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
    },
    mountains: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Shymbulak%2C_Almaty_%28P1180205-Pano%29.jpg/1920px-Shymbulak%2C_Almaty_%28P1180205-Pano%29.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Shymbulak,_Almaty_(P1180205-Pano).jpg",
      author: "Matti Blume", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
    },
    steppe: {
      src: "https://upload.wikimedia.org/wikipedia/commons/1/17/Astana-steppe-7748.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Astana-steppe-7748.jpg",
      author: "Vmenkov", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
    }
  },

  // The home-page timeline. Years are decimal (2024.67 = September 2024).
  // fadeStart: the start year is not shown (unknown or private) - the band fades in from the left.
  // open: still going - the band runs to "now". future: planned, drawn with a dashed border.
  timeline: {
    min: 2016, max: 2032, now: 2026.93,
    bands: [
      { id: "school", start: 2016, end: 2024.45, fadeStart: true, color: "sage", page: "education.html",
        items: [{ id: "school_grad", start: 2024.2, end: 2024.45 }] },
      { id: "chess", start: 2016, end: null, open: true, fadeStart: true, color: "ochre", page: "activities.html",
        items: [{ id: "chess_play", start: 2016, end: null }, { id: "chess_cms", start: 2016, end: null }] },
      { id: "kbtu", start: 2024.67, end: 2028.45, color: "indigo", page: "education.html",
        items: [
          { id: "kbtu_y1", start: 2024.67, end: 2025.45 },
          { id: "kbtu_y2", start: 2025.67, end: 2026.45 },
          { id: "kbtu_y3", start: 2026.67, end: 2027.45 },
          { id: "kbtu_y4", start: 2027.67, end: 2028.45, future: true }
        ] },
      { id: "teach", start: 2022, end: null, open: true, fadeStart: true, color: "plum", page: "activities.html",
        items: [{ id: "teach_eng", start: 2022, end: null }] },
      { id: "site", start: 2026.75, end: 2026.95, color: "teal", page: "projects.html",
        items: [{ id: "site_tsis", start: 2026.75, end: 2026.95 }] },
      { id: "cyber", start: 2026.93, end: 2032, future: true, color: "brick", page: "plans.html",
        items: [
          { id: "cyber_learn", start: 2026.93, end: 2028.45, future: true },
          { id: "cyber_grad", start: 2028.3, end: 2028.5, future: true },
          { id: "cyber_job", start: 2028.5, end: 2032, future: true }
        ] }
    ]
  },

  // Completed subjects (years 1 and 2) and the current semester. VERIFY against your transcript,
  // then set subjectsVerified to true above. Names are kept in English, as on KBTU transcripts.
  subjects: [
    { year: 1, name: "Programming Principles I" },
    { year: 1, name: "Programming Principles II" },
    { year: 1, name: "Discrete Mathematics" },
    { year: 1, name: "Calculus I" },
    { year: 1, name: "Linear Algebra" },
    { year: 2, name: "Object-Oriented Programming and Design" },
    { year: 2, name: "Algorithms and Data Structures" },
    { year: 2, name: "Database Systems" },
    { year: 2, name: "Computer Networks" },
    { year: 2, name: "Web Development" },
    { year: 3, name: "Software Engineering", current: true },
    { year: 3, name: "Cybersecurity", current: true },
    { year: 3, name: "Business for information systems", current: true },
  ]
};

/* ---------- 2. Text in three languages ---------- */
window.I18N = {
  /* =============================== ENGLISH =============================== */
  en: {
    langName: "English", langShort: "ENG",
    meta: {
      siteName: "Amina Sabit",
      home: { title: "Amina Sabit - a walkable timeline", desc: "Personal website of Amina Sabit, 3rd-year Information Systems student at KBTU, Almaty." },
      education: { title: "Education - Amina Sabit", desc: "KBTU, Information Systems, school-lyceum in Karaganda and completed subjects." },
      activities: { title: "Chess, teaching and achievements - Amina Sabit", desc: "Hobbies, achievements and extracurricular activities of Amina Sabit." },
      projects: { title: "Projects - Amina Sabit", desc: "Projects and evidence of skills." },
      plans: { title: "Future plans - Amina Sabit", desc: "Study and career plans: becoming a cybersecurity specialist." },
      contact: { title: "Contact and privacy - Amina Sabit", desc: "How to contact Amina Sabit and how this website treats your data." },
      notfound: { title: "Room not found - Amina Sabit", desc: "This page does not exist." }
    },
    ui: {
      skip: "Skip to content",
      tagline: "A walkable timeline - one student, every chapter, under one roof.",
      rooms: "Rooms",
      language: "Language",
      nav: { home: "Main hall", education: "Education", activities: "Activities", projects: "Projects", plans: "Plans", contact: "Contact" },
      roomNo: "Room",
      enterRoom: "Enter the room",
      back: "Back to the main hall",
      viewTimeline: "Timeline", viewGallery: "Gallery",
      viewLabel: "Choose a view",
      from: "From", to: "To", allYears: "All years",
      startYear: "Start year", endYear: "End year",
      now: "Now",
      ongoing: "ongoing",
      until: "until",
      planned: "planned",
      hint: "Click a hall to read its plaque - drag the handles to travel in time",
      timelineLabel: "Timeline of Amina's life chapters, from {a} to {b}",
      photoSlot: "Photo coming soon",
      photoCredit: "Photo",
      byLicense: "by {author}, {license}, via Wikimedia Commons",
      footerMade: "Designed and built by Amina Sabit with an AI coding assistant - every line reviewed by me.",
      footerCredits: "Photo credits",
      footerPrivacy: "Privacy",
      noscript: "This website needs JavaScript to show its content. / Сайт жұмыс істеуі үшін JavaScript қажет. / Для работы сайта нужен JavaScript."
    },
    home: {
      eyebrow: "Main hall",
      title: "Amina Sabit",
      lead: "3rd-year Information Systems student at Kazakh-British Technical University in Almaty. Candidate Master of Sport in chess, English tutor for schoolchildren, and a future cybersecurity specialist.",
      portraitAlt: "Portrait of Amina Sabit",
      galleryIntro: "Every chapter of the timeline is a room. Choose one to walk in."
    },
    tl: {
      school: { title: "School-lyceum, Karaganda", text: "My school years at the school-lyceum named after Slamiya Sattarov in Karaganda, where I discovered maths, languages and competitive chess." },
      school_grad: { title: "Graduated - 2024" },
      chess: { title: "Chess", text: "Chess taught me to calculate, to stay calm under a clock and to learn from every lost game. It is my oldest and most serious hobby." },
      chess_play: { title: "Tournament play" },
      chess_cms: { title: "Candidate Master of Sport (CMS)" },
      kbtu: { title: "KBTU - Information Systems", text: "Bachelor programme in Information Systems at the School of Information Technology and Engineering, Kazakh-British Technical University." },
      kbtu_y1: { title: "Year 1 - foundations" },
      kbtu_y2: { title: "Year 2 - systems and data" },
      kbtu_y3: { title: "Year 3 - software engineering" },
      kbtu_y4: { title: "Year 4 - graduation (planned)" },
      teach: { title: "Teaching English", text: "I teach English to schoolchildren. Explaining grammar to a 12-year-old is the best test of whether you understand it yourself." },
      teach_eng: { title: "English lessons for schoolchildren" },
      site: { title: "This website", text: "Built for Software Engineering TSIS #01 through a documented vibe-coding workflow: requirements, design, code, tests and launch." },
      site_tsis: { title: "TSIS #01 - personal website" },
      cyber: { title: "Cybersecurity", text: "The next chapter: building security skills during my studies and starting a career as a cybersecurity specialist." },
      cyber_learn: { title: "Security fundamentals and CTF practice" },
      cyber_grad: { title: "Graduation" },
      cyber_job: { title: "Cybersecurity specialist (goal)" }
    },
    education: {
      eyebrow: "Room I",
      title: "Education",
      lead: "Two buildings shaped how I learn: a school-lyceum in Karaganda and a historic university building in the centre of Almaty.",
      kbtuTitle: "Kazakh-British Technical University",
      kbtuMeta: "Almaty - 2024 - 2028 (expected) - Bachelor",
      kbtuText: "I study Information Systems at the School of Information Technology and Engineering (SITE). The programme combines programming, databases, networks and software engineering with the business side of information systems. Now I am in my 3rd year.",
      kbtuPhotoAlt: "Main building of Kazakh-British Technical University on Tole Bi street in Almaty, with tall columns",
      kbtuPhotoCaption: "The KBTU main building, completed in 1957",
      myKbtuAlt: "Amina at KBTU",
      schoolTitle: "School-lyceum named after Slamiya Sattarova",
      schoolMeta: "Karaganda - graduated in 2024",
      schoolText: "Before KBTU I studied at a school-lyceum in Karaganda. The lyceum gave me a strong base in mathematics and English, and time to grow as a chess player.",
      schoolPhotoAlt: "The Miners' Palace of Culture in Karaganda, a classical building with columns",
      schoolPhotoCaption: "Karaganda, my home city - the Miners' Palace of Culture",
      mySchoolAlt: "Amina at her school graduation",
      subjectsTitle: "Catalogue of completed subjects",
      subjectsLead: "Courses I have completed at KBTU, and the ones I am taking now.",
      year: "Year",
      current: "in progress",
      verifyNote: "List to be checked against my transcript."
    },
    activities: {
      eyebrow: "Room II",
      title: "Chess, teaching and achievements",
      lead: "Outside lectures I spend my time at a chessboard and in front of a class.",
      chessTitle: "Chess",
      chessMeta: "Hobby and sport - Candidate Master of Sport",
      chessText: "I play classical and rapid chess in tournaments. Reaching the Candidate Master of Sport (CMS) title took years of training, opening preparation and analysing my own mistakes. Chess is also where my interest in security started: both are about seeing the opponent's next move before it happens.",
      chessPhotoAlt: "A wooden chessboard with pieces in the middle of a game",
      myChessAlt: "Amina playing in a chess tournament",
      teachTitle: "Teaching English to schoolchildren",
      teachMeta: "Extracurricular - volunteer and tutoring work",
      teachText: "I help schoolchildren learn English: grammar, speaking practice and exam preparation. Teaching made me more patient and showed me how to explain hard things simply.",
      teachPhotoAlt: "Shelves and stacks of books in a library",
      myTeachAlt: "Amina during an English lesson",
      achTitle: "Achievements",
      ach: [
        { title: "Candidate Master of Sport (CMS) in chess", meta: "Chess" },
        { title: "Admitted to KBTU, Information Systems", meta: "2024" },
        { title: "Published this personal website in three languages", meta: "December 2026" }
      ]
    },
    projects: {
      eyebrow: "Room III",
      title: "Projects",
      lead: "Evidence of skills. Links appear only where the work is safe to publish.",
      siteTitle: "Personal website - TSIS #01",
      siteMeta: "HTML, CSS, JavaScript - December 2026",
      siteText: "This website. I wrote requirements, user stories and UML diagrams first, generated a first version with an AI coding assistant, then reviewed, tested and fixed it myself. It supports Kazakh, Russian and English, works on phones and desktops, and is hosted on InfinityFree over HTTPS.",
      sitePoints: ["7 pages, 3 languages, one content file", "Interactive timeline with a year range slider", "Accessibility: keyboard navigation, alt text, skip link", "Contact form with validation that stores no data"],
      siteShotAlt: "Screenshot of this website's timeline page",
      repo: "Source code",
      nextTitle: "Next exhibit",
      nextText: "Course projects from Web Development and Software Engineering will appear here when they are ready to publish."
    },
    plans: {
      eyebrow: "Room IV",
      title: "Future plans",
      lead: "Goal: to become a cybersecurity specialist who understands both the systems and the people who use them.",
      photoAlt: "Rows of server racks with cables in a data centre",
      steps: [
        { when: "2026 - 2027", title: "Build the foundation", text: "Networks, operating systems and Linux in depth; secure coding in my own projects." },
        { when: "2027", title: "Practise", text: "Capture-the-flag (CTF) competitions and practice labs; an internship in IT or information security." },
        { when: "2028", title: "Graduate", text: "Finish the Information Systems bachelor programme at KBTU with a security-focused diploma project." },
        { when: "After 2028", title: "Work in cybersecurity", text: "Start as a security analyst, then grow into penetration testing or security engineering. A master's degree is an option." }
      ],
      mountainsAlt: "Mountain slopes of Shymbulak above Almaty",
      quote: "In chess and in security, you win by thinking one move ahead."
    },
    contact: {
      eyebrow: "Room V",
      title: "Contact",
      lead: "For study projects, chess or English lessons, write to me. I answer within a few days.",
      links: "Links",
      emailLabel: "Email",
      noEmail: "Email will be added soon.",
      formTitle: "Write a message",
      formNote: "The form opens your own email app with the message ready to send. This website does not store anything you type.",
      name: "Your name", email: "Your email", message: "Message",
      consent: "I agree that my name and email are used only to answer this message.",
      send: "Open in email app",
      errors: {
        nameRequired: "Please enter your name (at least 2 letters).",
        emailInvalid: "Please enter a valid email address, for example name@example.com.",
        messageShort: "The message is too short - at least 10 characters, please.",
        messageLong: "The message is too long - 2000 characters at most.",
        consentRequired: "Please tick the box to agree.",
        noRecipient: "Sorry, the contact email is not configured yet."
      },
      success: "Your email app should open now. If it did not, copy the text and write to me directly.",
      privacyTitle: "Privacy statement",
      privacy: [
        "This is a static personal website. It has no accounts, no cookies, no analytics and no database.",
        "Only your language choice is saved in your browser (localStorage) so that the site remembers it. You can clear it at any time.",
        "I do not publish my home address, phone number, grades or documents. Photos of other people appear only with their permission.",
        "Photographs from Wikimedia Commons are used under their free licences and credited below."
      ],
      creditsTitle: "Photo credits",
      creditsNote: "All stock images are real photographs, not AI-generated."
    },
    notfound: {
      eyebrow: "Room 404",
      title: "This room is closed",
      lead: "The page you are looking for does not exist or was moved."
    }
  },

  /* =============================== РУССКИЙ =============================== */
  ru: {
    langName: "Русский", langShort: "РУС",
    meta: {
      siteName: "Амина Сабит",
      home: { title: "Амина Сабит - прогулка по времени", desc: "Личный сайт Амины Сабит, студентки 3 курса специальности «Информационные системы» КБТУ, Алматы." },
      education: { title: "Образование - Амина Сабит", desc: "КБТУ, «Информационные системы», школа-лицей в Караганде и пройденные дисциплины." },
      activities: { title: "Шахматы, преподавание и достижения - Амина Сабит", desc: "Увлечения, достижения и внеучебная деятельность Амины Сабит." },
      projects: { title: "Проекты - Амина Сабит", desc: "Проекты и подтверждение навыков." },
      plans: { title: "Планы на будущее - Амина Сабит", desc: "Планы учебы и карьеры: стать специалистом по кибербезопасности." },
      contact: { title: "Контакты и конфиденциальность - Амина Сабит", desc: "Как связаться с Аминой Сабит и как сайт обращается с вашими данными." },
      notfound: { title: "Зал не найден - Амина Сабит", desc: "Такой страницы нет." }
    },
    ui: {
      skip: "Перейти к содержанию",
      tagline: "Прогулка по времени - одна студентка, все главы, под одной крышей.",
      rooms: "Залы",
      language: "Язык",
      nav: { home: "Главный зал", education: "Образование", activities: "Увлечения", projects: "Проекты", plans: "Планы", contact: "Контакты" },
      roomNo: "Зал",
      enterRoom: "Войти в зал",
      back: "Вернуться в главный зал",
      viewTimeline: "Хронология", viewGallery: "Галерея",
      viewLabel: "Выберите вид",
      from: "С", to: "По", allYears: "Все годы",
      startYear: "Начальный год", endYear: "Конечный год",
      now: "Сейчас",
      ongoing: "продолжается",
      until: "до",
      planned: "в планах",
      hint: "Нажмите на зал, чтобы прочитать табличку - двигайте ползунки, чтобы путешествовать во времени",
      timelineLabel: "Хронология глав жизни Амины, с {a} по {b}",
      photoSlot: "Фото скоро появится",
      photoCredit: "Фото",
      byLicense: "автор {author}, {license}, Wikimedia Commons",
      footerMade: "Дизайн и разработка - Амина Сабит с помощью ИИ-ассистента; каждая строка проверена мной.",
      footerCredits: "Авторы фото",
      footerPrivacy: "Конфиденциальность",
      noscript: "This website needs JavaScript to show its content. / Сайт жұмыс істеуі үшін JavaScript қажет. / Для работы сайта нужен JavaScript."
    },
    home: {
      eyebrow: "Главный зал",
      title: "Амина Сабит",
      lead: "Студентка 3 курса специальности «Информационные системы» в Казахстанско-Британском техническом университете (Алматы). Кандидат в мастера спорта по шахматам, преподаю английский школьникам и готовлюсь стать специалистом по кибербезопасности.",
      portraitAlt: "Портрет Амины Сабит",
      galleryIntro: "Каждая глава хронологии - это отдельный зал. Выберите, куда войти."
    },
    tl: {
      school: { title: "Школа-лицей, Караганда", text: "Школьные годы в школе-лицее имени Сламии Саттарова в Караганде, где я полюбила математику, языки и турнирные шахматы." },
      school_grad: { title: "Выпуск - 2024" },
      chess: { title: "Шахматы", text: "Шахматы научили меня считать варианты, сохранять спокойствие при цейтноте и учиться на каждом проигрыше. Это мое самое давнее и серьезное увлечение." },
      chess_play: { title: "Турнирная игра" },
      chess_cms: { title: "Кандидат в мастера спорта (КМС)" },
      kbtu: { title: "КБТУ - Информационные системы", text: "Бакалавриат по специальности «Информационные системы» в Школе информационных технологий и инженерии Казахстанско-Британского технического университета." },
      kbtu_y1: { title: "1 курс - основы" },
      kbtu_y2: { title: "2 курс - системы и данные" },
      kbtu_y3: { title: "3 курс - программная инженерия" },
      kbtu_y4: { title: "4 курс - выпуск (в планах)" },
      teach: { title: "Преподавание английского", text: "Я преподаю английский школьникам. Объяснить грамматику двенадцатилетнему ребенку - лучшая проверка того, понимаешь ли ты ее сама." },
      teach_eng: { title: "Уроки английского для школьников" },
      site: { title: "Этот сайт", text: "Создан для TSIS #01 по программной инженерии через задокументированный процесс вайб-кодинга: требования, дизайн, код, тесты и запуск." },
      site_tsis: { title: "TSIS #01 - личный сайт" },
      cyber: { title: "Кибербезопасность", text: "Следующая глава: развивать навыки безопасности во время учебы и начать карьеру специалиста по кибербезопасности." },
      cyber_learn: { title: "Основы безопасности и практика CTF" },
      cyber_grad: { title: "Выпуск" },
      cyber_job: { title: "Специалист по кибербезопасности (цель)" }
    },
    education: {
      eyebrow: "Зал I",
      title: "Образование",
      lead: "Два здания определили, как я учусь: школа-лицей в Караганде и историческое здание университета в центре Алматы.",
      kbtuTitle: "Казахстанско-Британский технический университет",
      kbtuMeta: "Алматы - 2024 - 2028 (ожидается) - бакалавриат",
      kbtuText: "Я учусь на специальности «Информационные системы» в Школе информационных технологий и инженерии (SITE). Программа сочетает программирование, базы данных, сети и программную инженерию с бизнес-стороной информационных систем. Сейчас я на 3 курсе.",
      kbtuPhotoAlt: "Главный корпус Казахстанско-Британского технического университета на улице Толе би в Алматы, с высокими колоннами",
      kbtuPhotoCaption: "Главный корпус КБТУ, построен в 1957 году",
      myKbtuAlt: "Амина в КБТУ",
      schoolTitle: "Школа-лицей имени Сламии Саттаровой",
      schoolMeta: "Караганда - выпуск 2024 года",
      schoolText: "До КБТУ я училась в школе-лицее в Караганде. Лицей дал мне сильную базу по математике и английскому языку и время, чтобы расти как шахматистка.",
      schoolPhotoAlt: "Дворец культуры горняков в Караганде, классическое здание с колоннами",
      schoolPhotoCaption: "Караганда, мой родной город - Дворец культуры горняков",
      mySchoolAlt: "Амина на школьном выпускном",
      subjectsTitle: "Каталог пройденных дисциплин",
      subjectsLead: "Курсы, которые я завершила в КБТУ, и те, что изучаю сейчас.",
      year: "Курс",
      current: "изучаю сейчас",
      verifyNote: "Список будет сверен с моим транскриптом."
    },
    activities: {
      eyebrow: "Зал II",
      title: "Шахматы, преподавание и достижения",
      lead: "Вне лекций я провожу время за шахматной доской и перед классом.",
      chessTitle: "Шахматы",
      chessMeta: "Хобби и спорт - кандидат в мастера спорта",
      chessText: "Я играю в турнирах по классическим и быстрым шахматам. Путь к званию кандидата в мастера спорта (КМС) занял годы тренировок, подготовки дебютов и разбора собственных ошибок. С шахмат начался и мой интерес к безопасности: и там, и там важно увидеть следующий ход соперника заранее.",
      chessPhotoAlt: "Деревянная шахматная доска с фигурами в середине партии",
      myChessAlt: "Амина играет в шахматном турнире",
      teachTitle: "Преподавание английского школьникам",
      teachMeta: "Внеучебная деятельность - волонтерство и репетиторство",
      teachText: "Я помогаю школьникам изучать английский: грамматика, разговорная практика и подготовка к экзаменам. Преподавание сделало меня терпеливее и научило объяснять сложное просто.",
      teachPhotoAlt: "Полки и стопки книг в библиотеке",
      myTeachAlt: "Амина на уроке английского",
      achTitle: "Достижения",
      ach: [
        { title: "Кандидат в мастера спорта (КМС) по шахматам", meta: "Шахматы" },
        { title: "Поступление в КБТУ, «Информационные системы»", meta: "2024" },
        { title: "Опубликовала этот личный сайт на трех языках", meta: "Декабрь 2026" }
      ]
    },
    projects: {
      eyebrow: "Зал III",
      title: "Проекты",
      lead: "Подтверждение навыков. Ссылки есть только там, где работу безопасно публиковать.",
      siteTitle: "Личный сайт - TSIS #01",
      siteMeta: "HTML, CSS, JavaScript - декабрь 2026",
      siteText: "Этот сайт. Сначала я написала требования, пользовательские истории и UML-диаграммы, затем сгенерировала первую версию с ИИ-ассистентом, а потом сама проверила, протестировала и исправила ее. Сайт поддерживает казахский, русский и английский, работает на телефонах и компьютерах и размещен на InfinityFree по HTTPS.",
      sitePoints: ["7 страниц, 3 языка, один файл с контентом", "Интерактивная хронология с ползунком лет", "Доступность: навигация с клавиатуры, alt-тексты, ссылка «к содержанию»", "Форма связи с проверкой ввода, не сохраняющая данные"],
      siteShotAlt: "Скриншот страницы с хронологией этого сайта",
      repo: "Исходный код",
      nextTitle: "Следующий экспонат",
      nextText: "Здесь появятся учебные проекты по веб-разработке и программной инженерии, когда их можно будет опубликовать."
    },
    plans: {
      eyebrow: "Зал IV",
      title: "Планы на будущее",
      lead: "Цель - стать специалистом по кибербезопасности, который понимает и системы, и людей, которые ими пользуются.",
      photoAlt: "Ряды серверных стоек с кабелями в дата-центре",
      steps: [
        { when: "2026 - 2027", title: "Заложить фундамент", text: "Глубоко изучить сети, операционные системы и Linux; писать безопасный код в своих проектах." },
        { when: "2027", title: "Практиковаться", text: "Соревнования CTF и практические лаборатории; стажировка в IT или информационной безопасности." },
        { when: "2028", title: "Окончить университет", text: "Завершить бакалавриат по «Информационным системам» в КБТУ с дипломным проектом по безопасности." },
        { when: "После 2028", title: "Работать в кибербезопасности", text: "Начать аналитиком по безопасности, затем вырасти до пентестера или инженера по безопасности. Магистратура - один из вариантов." }
      ],
      mountainsAlt: "Горные склоны Шымбулака над Алматы",
      quote: "И в шахматах, и в безопасности побеждает тот, кто думает на ход вперед."
    },
    contact: {
      eyebrow: "Зал V",
      title: "Контакты",
      lead: "По учебным проектам, шахматам или урокам английского - пишите мне. Отвечаю в течение нескольких дней.",
      links: "Ссылки",
      emailLabel: "Эл. почта",
      noEmail: "Адрес почты скоро появится.",
      formTitle: "Написать сообщение",
      formNote: "Форма открывает ваше почтовое приложение с готовым письмом. Сайт не сохраняет ничего из того, что вы вводите.",
      name: "Ваше имя", email: "Ваш email", message: "Сообщение",
      consent: "Я согласен(на), что мое имя и email будут использованы только для ответа на это сообщение.",
      send: "Открыть в почте",
      errors: {
        nameRequired: "Введите имя (не меньше 2 букв).",
        emailInvalid: "Введите корректный email, например name@example.com.",
        messageShort: "Сообщение слишком короткое - нужно не меньше 10 символов.",
        messageLong: "Сообщение слишком длинное - не больше 2000 символов.",
        consentRequired: "Отметьте галочку согласия.",
        noRecipient: "Извините, адрес для связи пока не настроен."
      },
      success: "Сейчас должно открыться почтовое приложение. Если этого не произошло, скопируйте текст и напишите мне напрямую.",
      privacyTitle: "Заявление о конфиденциальности",
      privacy: [
        "Это статический личный сайт. Здесь нет аккаунтов, cookie, аналитики и базы данных.",
        "В браузере (localStorage) сохраняется только выбранный язык, чтобы сайт его запомнил. Его можно удалить в любой момент.",
        "Я не публикую домашний адрес, номер телефона, оценки и документы. Фото других людей - только с их разрешения.",
        "Фотографии с Wikimedia Commons используются по их свободным лицензиям, авторы указаны ниже."
      ],
      creditsTitle: "Авторы фотографий",
      creditsNote: "Все стоковые изображения - настоящие фотографии, а не сгенерированные ИИ."
    },
    notfound: {
      eyebrow: "Зал 404",
      title: "Этот зал закрыт",
      lead: "Страница, которую вы ищете, не существует или была перемещена."
    }
  },

  /* =============================== ҚАЗАҚША =============================== */
  kk: {
    langName: "Қазақша", langShort: "ҚАЗ",
    meta: {
      siteName: "Амина Сабит",
      home: { title: "Амина Сабит - уақыт бойымен серуен", desc: "Амина Сабиттің жеке сайты: ҚБТУ «Ақпараттық жүйелер» мамандығының 3-курс студенті, Алматы." },
      education: { title: "Білім - Амина Сабит", desc: "ҚБТУ, «Ақпараттық жүйелер», Қарағандыдағы мектеп-лицей және өткен пәндер." },
      activities: { title: "Шахмат, сабақ беру және жетістіктер - Амина Сабит", desc: "Амина Сабиттің қызығушылықтары, жетістіктері және сабақтан тыс іс-әрекеті." },
      projects: { title: "Жобалар - Амина Сабит", desc: "Жобалар және дағдылардың дәлелі." },
      plans: { title: "Болашақ жоспарлар - Амина Сабит", desc: "Оқу мен мансап жоспарлары: киберқауіпсіздік маманы болу." },
      contact: { title: "Байланыс және құпиялылық - Амина Сабит", desc: "Амина Сабитпен қалай байланысуға болады және сайт деректеріңізді қалай қолданады." },
      notfound: { title: "Зал табылмады - Амина Сабит", desc: "Мұндай бет жоқ." }
    },
    ui: {
      skip: "Негізгі мазмұнға өту",
      tagline: "Уақыт бойымен серуен - бір студент, барлық тараулар, бір шаңырақ астында.",
      rooms: "Залдар",
      language: "Тіл",
      nav: { home: "Басты зал", education: "Білім", activities: "Қызығушылықтар", projects: "Жобалар", plans: "Жоспарлар", contact: "Байланыс" },
      roomNo: "Зал",
      enterRoom: "Залға кіру",
      back: "Басты залға оралу",
      viewTimeline: "Хронология", viewGallery: "Галерея",
      viewLabel: "Көріністі таңдаңыз",
      from: "Бастап", to: "Дейін", allYears: "Барлық жылдар",
      startYear: "Бастапқы жыл", endYear: "Соңғы жыл",
      now: "Қазір",
      ongoing: "жалғасуда",
      until: "дейін",
      planned: "жоспарда",
      hint: "Тақтайшаны оқу үшін залды басыңыз - уақытта саяхаттау үшін жүгірткілерді жылжытыңыз",
      timelineLabel: "Амина өмірінің тарауларының хронологиясы, {a} - {b}",
      photoSlot: "Фото жақында қосылады",
      photoCredit: "Фото",
      byLicense: "авторы {author}, {license}, Wikimedia Commons",
      footerMade: "Дизайн мен әзірлеу - Амина Сабит, ЖИ-көмекшінің көмегімен; әр жолды өзім тексердім.",
      footerCredits: "Фото авторлары",
      footerPrivacy: "Құпиялылық",
      noscript: "This website needs JavaScript to show its content. / Сайт жұмыс істеуі үшін JavaScript қажет. / Для работы сайта нужен JavaScript."
    },
    home: {
      eyebrow: "Басты зал",
      title: "Амина Сабит",
      lead: "Алматыдағы Қазақстан-Британ техникалық университетінің «Ақпараттық жүйелер» мамандығының 3-курс студентімін. Шахматтан спорт шеберлігіне үміткермін, мектеп оқушыларына ағылшын тілін үйретемін және болашақта киберқауіпсіздік маманы болуға дайындалып жүрмін.",
      portraitAlt: "Амина Сабиттің портреті",
      galleryIntro: "Хронологияның әр тарауы - жеке зал. Қайсысына кіретініңізді таңдаңыз."
    },
    tl: {
      school: { title: "Мектеп-лицей, Қарағанды", text: "Қарағандыдағы Сламия Саттаров атындағы мектеп-лицейдегі оқу жылдарым: осында математиканы, тілдерді және турнирлік шахматты жақсы көрдім." },
      school_grad: { title: "Бітіру - 2024" },
      chess: { title: "Шахмат", text: "Шахмат мені нұсқаларды есептеуге, уақыт тапшылығында сабыр сақтауға және әр жеңілістен сабақ алуға үйретті. Бұл менің ең ұзақ әрі ең маңызды хоббиім." },
      chess_play: { title: "Турнирлік ойын" },
      chess_cms: { title: "Спорт шеберлігіне үміткер (СШҮ)" },
      kbtu: { title: "ҚБТУ - Ақпараттық жүйелер", text: "Қазақстан-Британ техникалық университетінің Ақпараттық технологиялар және инженерия мектебіндегі «Ақпараттық жүйелер» бакалавриаты." },
      kbtu_y1: { title: "1-курс - негіздер" },
      kbtu_y2: { title: "2-курс - жүйелер мен деректер" },
      kbtu_y3: { title: "3-курс - бағдарламалық инженерия" },
      kbtu_y4: { title: "4-курс - бітіру (жоспарда)" },
      teach: { title: "Ағылшын тілін үйрету", text: "Мектеп оқушыларына ағылшын тілін үйретемін. Грамматиканы он екі жасар балаға түсіндіру - оны өзің түсінетініңді тексерудің ең жақсы жолы." },
      teach_eng: { title: "Оқушыларға арналған ағылшын сабақтары" },
      site: { title: "Осы сайт", text: "Бағдарламалық инженерия пәнінің TSIS #01 тапсырмасы үшін құжатталған вайб-кодинг үдерісі арқылы жасалды: талаптар, дизайн, код, тесттер және іске қосу." },
      site_tsis: { title: "TSIS #01 - жеке сайт" },
      cyber: { title: "Киберқауіпсіздік", text: "Келесі тарау: оқу кезінде қауіпсіздік дағдыларын дамыту және киберқауіпсіздік маманы ретінде мансапты бастау." },
      cyber_learn: { title: "Қауіпсіздік негіздері және CTF тәжірибесі" },
      cyber_grad: { title: "Бітіру" },
      cyber_job: { title: "Киберқауіпсіздік маманы (мақсат)" }
    },
    education: {
      eyebrow: "I зал",
      title: "Білім",
      lead: "Менің оқу жолымды екі ғимарат қалыптастырды: Қарағандыдағы мектеп-лицей және Алматы орталығындағы тарихи университет ғимараты.",
      kbtuTitle: "Қазақстан-Британ техникалық университеті",
      kbtuMeta: "Алматы - 2024 - 2028 (күтілуде) - бакалавриат",
      kbtuText: "Ақпараттық технологиялар және инженерия мектебінде (SITE) «Ақпараттық жүйелер» мамандығы бойынша оқимын. Бағдарлама бағдарламалауды, дерекқорларды, желілерді және бағдарламалық инженерияны ақпараттық жүйелердің бизнес жағымен ұштастырады. Қазір 3-курстамын.",
      kbtuPhotoAlt: "Алматыдағы Төле би көшесіндегі Қазақстан-Британ техникалық университетінің биік бағаналы бас ғимараты",
      kbtuPhotoCaption: "ҚБТУ бас ғимараты, 1957 жылы салынған",
      myKbtuAlt: "Амина ҚБТУ-да",
      schoolTitle: "Сламия Саттарова атындағы мектеп-лицей",
      schoolMeta: "Қарағанды - 2024 жылы бітірдім",
      schoolText: "ҚБТУ-ға дейін Қарағандыдағы мектеп-лицейде оқыдым. Лицей маған математика мен ағылшын тілінен мықты негіз берді және шахматшы ретінде өсуге уақыт берді.",
      schoolPhotoAlt: "Қарағандыдағы Кеншілер мәдениет сарайы, бағаналары бар классикалық ғимарат",
      schoolPhotoCaption: "Туған қалам Қарағанды - Кеншілер мәдениет сарайы",
      mySchoolAlt: "Амина мектеп бітіру кешінде",
      subjectsTitle: "Өткен пәндер каталогы",
      subjectsLead: "ҚБТУ-да аяқтаған курстарым және қазір оқып жүрген пәндерім.",
      year: "Курс",
      current: "қазір оқудамын",
      verifyNote: "Тізім транскриптіммен салыстырылады."
    },
    activities: {
      eyebrow: "II зал",
      title: "Шахмат, сабақ беру және жетістіктер",
      lead: "Дәрістен тыс уақытымды шахмат тақтасының басында және сынып алдында өткіземін.",
      chessTitle: "Шахмат",
      chessMeta: "Хобби және спорт - спорт шеберлігіне үміткер",
      chessText: "Классикалық және жылдам шахматтан турнирлерде ойнаймын. Спорт шеберлігіне үміткер (СШҮ) атағына жету үшін жылдар бойы жаттығу, дебюттерге дайындалу және өз қателіктерімді талдау қажет болды. Қауіпсіздікке деген қызығушылығым да шахматтан басталды: екеуінде де қарсыластың келесі жүрісін алдын ала көру маңызды.",
      chessPhotoAlt: "Ойын ортасындағы фигуралары бар ағаш шахмат тақтасы",
      myChessAlt: "Амина шахмат турнирінде ойнап отыр",
      teachTitle: "Оқушыларға ағылшын тілін үйрету",
      teachMeta: "Сабақтан тыс іс-әрекет - еріктілік және репетиторлық",
      teachText: "Мектеп оқушыларына ағылшын тілін үйренуге көмектесемін: грамматика, сөйлеу тәжірибесі және емтиханға дайындық. Сабақ беру мені сабырлы етті және күрделі нәрсені қарапайым түсіндіруге үйретті.",
      teachPhotoAlt: "Кітапханадағы кітап сөрелері мен кітап үйінділері",
      myTeachAlt: "Амина ағылшын тілі сабағында",
      achTitle: "Жетістіктер",
      ach: [
        { title: "Шахматтан спорт шеберлігіне үміткер (СШҮ)", meta: "Шахмат" },
        { title: "ҚБТУ-ға «Ақпараттық жүйелер» мамандығына түстім", meta: "2024" },
        { title: "Осы жеке сайтты үш тілде жарияладым", meta: "2026 жылғы желтоқсан" }
      ]
    },
    projects: {
      eyebrow: "III зал",
      title: "Жобалар",
      lead: "Дағдылардың дәлелі. Сілтемелер тек жариялауға қауіпсіз жұмыстарға ғана берілген.",
      siteTitle: "Жеке сайт - TSIS #01",
      siteMeta: "HTML, CSS, JavaScript - 2026 жылғы желтоқсан",
      siteText: "Осы сайт. Алдымен талаптарды, пайдаланушы тарихтарын және UML диаграммаларын жаздым, содан кейін ЖИ-көмекшімен алғашқы нұсқасын жасадым, кейін оны өзім тексеріп, тестілеп, түзеттім. Сайт қазақ, орыс және ағылшын тілдерін қолдайды, телефон мен компьютерде жұмыс істейді және InfinityFree-де HTTPS арқылы орналастырылған.",
      sitePoints: ["7 бет, 3 тіл, бір мазмұн файлы", "Жылдар жүгірткісі бар интерактивті хронология", "Қолжетімділік: пернетақтамен навигация, alt-мәтін, мазмұнға өту сілтемесі", "Деректерді сақтамайтын, енгізуді тексеретін байланыс формасы"],
      siteShotAlt: "Осы сайттың хронология бетінің скриншоты",
      repo: "Бастапқы код",
      nextTitle: "Келесі экспонат",
      nextText: "Веб-әзірлеу және бағдарламалық инженерия пәндері бойынша оқу жобалары жариялауға дайын болғанда осында пайда болады."
    },
    plans: {
      eyebrow: "IV зал",
      title: "Болашақ жоспарлар",
      lead: "Мақсатым - жүйелерді де, оларды пайдаланатын адамдарды да түсінетін киберқауіпсіздік маманы болу.",
      photoAlt: "Деректер орталығындағы кабельдері бар серверлік тіректер қатарлары",
      steps: [
        { when: "2026 - 2027", title: "Іргетас қалау", text: "Желілерді, операциялық жүйелерді және Linux-ты терең меңгеру; өз жобаларымда қауіпсіз код жазу." },
        { when: "2027", title: "Тәжірибе жинау", text: "CTF жарыстары және практикалық зертханалар; IT немесе ақпараттық қауіпсіздік саласында тағылымдама." },
        { when: "2028", title: "Университетті бітіру", text: "ҚБТУ-дағы «Ақпараттық жүйелер» бакалавриатын қауіпсіздікке арналған дипломдық жобамен аяқтау." },
        { when: "2028 жылдан кейін", title: "Киберқауіпсіздік саласында жұмыс істеу", text: "Қауіпсіздік талдаушысы ретінде бастап, кейін пентестер немесе қауіпсіздік инженері болып өсу. Магистратура да мүмкін нұсқа." }
      ],
      mountainsAlt: "Алматы үстіндегі Шымбұлақ тау беткейлері",
      quote: "Шахматта да, қауіпсіздікте де бір жүріс алға ойлайтын адам жеңеді."
    },
    contact: {
      eyebrow: "V зал",
      title: "Байланыс",
      lead: "Оқу жобалары, шахмат немесе ағылшын сабақтары бойынша маған жазыңыз. Бірнеше күн ішінде жауап беремін.",
      links: "Сілтемелер",
      emailLabel: "Эл. пошта",
      noEmail: "Пошта мекенжайы жақында қосылады.",
      formTitle: "Хабарлама жазу",
      formNote: "Форма дайын хатпен өз пошта қолданбаңызды ашады. Сайт сіз енгізген ешнәрсені сақтамайды.",
      name: "Атыңыз", email: "Email-ыңыз", message: "Хабарлама",
      consent: "Атым мен email-ым тек осы хабарламаға жауап беру үшін қолданылатынына келісемін.",
      send: "Поштада ашу",
      errors: {
        nameRequired: "Атыңызды енгізіңіз (кемінде 2 әріп).",
        emailInvalid: "Дұрыс email енгізіңіз, мысалы name@example.com.",
        messageShort: "Хабарлама тым қысқа - кемінде 10 таңба болуы керек.",
        messageLong: "Хабарлама тым ұзын - 2000 таңбадан аспауы керек.",
        consentRequired: "Келісім белгісін қойыңыз.",
        noRecipient: "Кешіріңіз, байланыс мекенжайы әлі бапталмаған."
      },
      success: "Пошта қолданбасы қазір ашылуы керек. Ашылмаса, мәтінді көшіріп, маған тікелей жазыңыз.",
      privacyTitle: "Құпиялылық туралы мәлімдеме",
      privacy: [
        "Бұл - статикалық жеке сайт. Мұнда аккаунттар, cookie файлдары, аналитика және дерекқор жоқ.",
        "Браузерде (localStorage) сайт есте сақтауы үшін тек таңдалған тіл сақталады. Оны кез келген уақытта өшіруге болады.",
        "Үй мекенжайымды, телефон нөмірімді, бағаларымды және құжаттарымды жарияламаймын. Басқа адамдардың фотосуреттері тек олардың рұқсатымен беріледі.",
        "Wikimedia Commons фотосуреттері еркін лицензиялары бойынша қолданылады, авторлары төменде көрсетілген."
      ],
      creditsTitle: "Фото авторлары",
      creditsNote: "Барлық стоктық суреттер - ЖИ жасаған емес, нақты фотосуреттер."
    },
    notfound: {
      eyebrow: "404 зал",
      title: "Бұл зал жабық",
      lead: "Сіз іздеген бет жоқ немесе басқа жерге көшірілген."
    }
  }
};
