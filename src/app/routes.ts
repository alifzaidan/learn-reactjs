export type RouteMeta = {
  path: string;
  title: string;
  section: "Mulai" | "Konsep" | "Hooks" | "Studi Kasus";
  description?: string;
};

export const routesMeta: RouteMeta[] = [
  {
    path: "/",
    title: "Beranda",
    section: "Mulai",
    description: "Peta belajar & cara memakai modul ini.",
  },
  {
    path: "/lesson/00-setup",
    title: "00 — Setup",
    description: "Cara menjalankan project, struktur folder, dan checklist.",
    section: "Konsep",
  },
  {
    path: "/lesson/00-web-recap",
    title: "00.1 — Web Recap",
    description: "Jembatan dari DOM & event manual ke React.",
    section: "Konsep",
  },
  {
    path: "/lesson/00-mental-model",
    title: "00.2 — Mental Model",
    description: "Render, state, effect, dan cara berpikir React.",
    section: "Konsep",
  },
  {
    path: "/lesson/01-jsx",
    title: "01 — JSX & Komponen",
    section: "Konsep",
    description: "JSX, props, dan cara React merender UI.",
  },
  {
    path: "/lesson/02-state",
    title: "02 — State (useState)",
    section: "Hooks",
    description: "State, event handler, dan update yang aman.",
  },
  {
    path: "/lesson/03-effects",
    title: "03 — Effect (useEffect)",
    section: "Hooks",
    description: "Side effects, dependency array, cleanup.",
  },
  {
    path: "/lesson/04-lists-forms",
    title: "04 — List & Form",
    section: "Konsep",
    description: "Render list, key, controlled input.",
  },
  {
    path: "/case-study/tasks",
    title: "Studi Kasus — Task Manager",
    section: "Studi Kasus",
    description: "CRUD task + filter + localStorage.",
  },
  {
    path: "/case-study/tasks-steps",
    title: "Studi Kasus — Step-by-step",
    section: "Studi Kasus",
    description: "Potongan kode per langkah (copy-paste).",
  },
];

export const sectionOrder: RouteMeta["section"][] = [
  "Mulai",
  "Konsep",
  "Hooks",
  "Studi Kasus",
];
