import type { ArtName } from "@/components/site/art";

export type Project = {
  name: string;
  line: string;
  body: string;
  tech: string[];
  images: string[];
  live?: string;
  github?: string;
  art: ArtName;
  /** Only featured projects are shown on the page. */
  featured?: boolean;
};

type Entry = Omit<Project, "images"> & {
  images?: string[];
  /** Start of the title in the database. When it matches, text, images and links come from the admin. */
  match?: string;
};

const shot = (name: string) => [`/shots/${name}.webp`];

/** Order here is the order on the page. Never add a repo link for Click Ceylon, the bakery system or similar client systems. */
export const entries: Entry[] = [
  {
    name: "Bakery & Outlet Management", art: "bakery", featured: true,
    line: "Runs bakeries from the production floor to the sales counter. Paying clients use it every day.",
    body: "A full system for bakery businesses, running as four separate client deployments.\n\nIt covers POS billing, production planning, recipe costing, goods received, suppliers, wastage tracking and finance reports, with dashboards and PDF and Excel exports.",
    tech: ["Java", "Spring Boot", "Spring Security", "MySQL", "Flyway", "React", "Tailwind CSS", "GitHub Actions"],
  },
  {
    name: "Click Ceylon", art: "ceylon", featured: true,
    line: "Travel booking for Sri Lanka: stays, local guides and experiences.",
    body: "Guests search with filters and a map, compare full prices and send a booking request. Owners manage rooms, prices, photos and bookings, and an admin panel handles listings, payments, reviews and commission.\n\nEvery table is protected with Row Level Security, and plan limits are checked in both the app and the database.",
    tech: ["Next.js 15", "TypeScript", "Supabase", "Tailwind CSS", "Leaflet", "Zod", "Vitest", "Playwright"],
    images: shot("click-ceylon"), live: "https://click-ceylon.vercel.app",
  },
  {
    name: "3D Warehouse", art: "warehouse", featured: true,
    line: "Walk through a warehouse in 3D and see where every item is.",
    body: "A multi-company warehouse app with a 3D view, a first-person walk-through and a \"you are here\" map.\n\nStock moves inside database transactions with row locks, and you can look up stock on any past date. Security includes HttpOnly cookies, Argon2 passwords, CSRF protection, rate limiting and tenant isolation. Tested with JUnit, Testcontainers and ArchUnit.",
    tech: ["Java 17", "Spring Boot 4", "MySQL", "React 19", "TypeScript", "three.js", "Docker", "Nginx"],
    github: "https://github.com/Pasindu9225/3D-WMS-",
  },
  {
    name: "Bordima.lk", art: "bordima", featured: true, match: "bordima",
    line: "Helps university students find a safe boarding place.",
    body: "Admins approve each provider and each listing before students can see it. Admins, providers and students each have their own login and area.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "NextAuth", "Tailwind CSS"],
    live: "https://bodima-com-webapp.vercel.app", github: "https://github.com/Pasindu9225/BODIMA.COM_webapp",
  },
  {
    name: "Cotton Bloom", art: "cotton", featured: true, match: "cotton bloom",
    line: "Online clothing store with stock, orders and sales charts.",
    body: "An online clothing store with an admin dashboard to manage products, track orders and see sales charts. GitHub Actions runs the automatic checks.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "NextAuth", "Cloudinary", "GitHub Actions"],
    live: "https://cotton-bloom.vercel.app", github: "https://github.com/Pasindu9225/cotton-bloom-E-Comerce-web-application",
  },
  {
    name: "Clinic-Mate", art: "clinic", match: "clinic-mate",
    line: "Appointments, staff and billing for a medical centre.",
    body: "Separate areas for patients, doctors and admins, with appointment booking and billing.",
    tech: ["Next.js", "Express", "TypeScript", "MySQL", "Tailwind CSS"],
  },
  {
    name: "Araliya Bags", art: "araliya",
    line: "Online shop and order dashboard with parcel tracking.",
    body: "Customers order online and pay cash on delivery. Staff confirm, pack and send each parcel from a dashboard and follow it to delivery. Stock goes down when an order is confirmed and comes back if it is cancelled or returned.",
    tech: ["Next.js", "TypeScript", "Turso", "Drizzle", "Tailwind CSS"],
    images: shot("araliya"), live: "https://araliya-bags.vercel.app",
  },
  {
    name: "Wilpattu Safaris", art: "safari",
    line: "Jeep safari site with booking on WhatsApp.",
    body: "Visitors choose a half-day, full-day or overnight safari in Wilpattu National Park and book directly on WhatsApp. The content is edited in Sanity.",
    tech: ["Next.js", "TypeScript", "Sanity", "Tailwind CSS"],
    images: shot("wilpattu"), live: "https://wilpattusafari.vercel.app",
  },
  {
    name: "PhotonDrop", art: "photon",
    line: "Sends files between devices using only moving QR codes.",
    body: "One screen plays a stream of animated QR codes and another device's camera rebuilds the file. It needs no Bluetooth and no Wi-Fi between the devices, and it recovers when some frames are missed.",
    tech: ["Next.js", "TypeScript", "Fountain codes", "ZXing", "jsQR"],
    images: shot("photondrop"), live: "https://optical-qr-based-data-transfer.vercel.app", github: "https://github.com/Pasindu9225/Optical-QR-based-Data-Transfer",
  },
  {
    name: "Tasks", art: "tasks",
    line: "A calm to-do app that understands \"pay bills tomorrow 5pm\".",
    body: "Type a task the way you would say it and the app picks out the date, time and list. It has subtasks, drag and drop, search, undo and live sync across devices, and it can be installed on a phone.",
    tech: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    images: shot("tasks"), live: "https://tasks-app-neon-rho.vercel.app",
  },
  {
    name: "Tuition class LMS", art: "lms",
    line: "Classes, QR attendance, payments and study materials.",
    body: "A learning system for tuition classes with areas for students, teachers and admins. It handles classes, attendance by QR code, payments and study materials.",
    tech: ["Java", "Spring Boot", "React", "TypeScript", "Vite"],
  },
  {
    name: "Point of sale", art: "pos",
    line: "Sales, products, customers and reports for a shop.",
    body: "A shop system with login, products, customers, sales and reports.",
    tech: ["TypeScript", "JavaScript", "Node.js"],
  },
  {
    name: "AI Interview Platform", art: "voice",
    line: "Practise job interviews by talking to an AI voice.",
    body: "Users sign in, create an interview and answer questions out loud to a voice assistant.",
    tech: ["Next.js", "TypeScript", "Vapi", "Gemini", "Firebase"],
    github: "https://github.com/Pasindu9225/ai-powerd-interview_platform",
  },
  {
    name: "Pneumonia detection", art: "lungs",
    line: "Checks an uploaded image for signs of pneumonia. A student project, not a medical tool.",
    body: "A neural network built with PyTorch sorts an uploaded image into pneumonia or no pneumonia. A small Flask API serves the result. This is a student project, not a medical tool.",
    tech: ["Python", "PyTorch", "Flask"],
    github: "https://github.com/Pasindu9225/AI-Pneumonia",
  },
  {
    name: "Quiz platform", art: "quiz", match: "quiz platform",
    line: "Create a quiz, share it and collect answers.",
    body: "Users register, create quizzes and share them for others to answer.",
    tech: ["Next.js", "Express", "MongoDB", "Tailwind CSS"],
  },
  {
    name: "AI Image Generator", art: "image", match: "ai image generator",
    line: "Turns a text prompt into a picture you can download.",
    body: "Users sign in, describe a picture and download the result. Images come from the FLUX.1-dev model on Hugging Face.",
    tech: ["Next.js", "Express", "MongoDB", "Hugging Face"],
  },
];

type Row = {
  title: string; description: string; imageUrls: string[]; techStack: string[];
  liveLink: string | null; githubLink: string | null;
};

// Private repos and client systems: their links must never reach the page, even if typed into the admin.
const hiddenRepos = /quiz-app|click-?ceylon|bakery|bms|clenic|clinic|pos(\/|$)|araliya|inntri|wilpattu|lms|my-todo/i;
const spareArt: ArtName[] = ["photon", "tasks", "quiz", "image", "pos"];

/** Joins the projects kept in code with the ones edited in the admin, and keeps the featured ones. Database text wins. */
export function mergeProjects(rows: Row[]): Project[] {
  const left = [...rows];
  const known = entries.map(({ match, ...entry }): Project => {
    const key = (match ?? entry.name).toLowerCase();
    const at = left.findIndex((r) => r.title.trim().toLowerCase().startsWith(key));
    const row = at < 0 ? undefined : left.splice(at, 1)[0];
    if (!row) return { ...entry, images: entry.images ?? [] };
    return {
      ...entry,
      body: row.description.trim() || entry.body,
      tech: row.techStack.length ? row.techStack : entry.tech,
      images: row.imageUrls.length ? row.imageUrls : entry.images ?? [],
      live: row.liveLink || undefined,
      github: row.githubLink || undefined,
    };
  });
  const added = left.map((r, i): Project => ({
    name: r.title.trim(),
    line: r.description.trim().split(/(?<=[.!?])\s|\n/)[0].slice(0, 120),
    body: r.description.trim(),
    tech: r.techStack, images: r.imageUrls,
    live: r.liveLink || undefined, github: r.githubLink || undefined,
    art: spareArt[i % spareArt.length], featured: true,
  }));
  return [...known, ...added].filter((p) => p.featured).map((p) => ({
    ...p,
    live: safe(p.live),
    github: p.github && !hiddenRepos.test(p.github) ? safe(p.github) : undefined,
  }));
}

export const safe = (url?: string) => (url && /^https?:\/\//.test(url) ? url : undefined);
