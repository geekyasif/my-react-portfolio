import profileJson from "../utils/geekyasif.json";
import { IProject, IUser, ProjectCategory } from "../typescript/UserInterfaces";

export const profileData: IUser = {
  ...(profileJson as IUser),
  social_links: {
    ...profileJson.social_links,
    linkedin: "https://www.linkedin.com/in/mohdasif10/",
  },
};

export const PROJECT_CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Personal",
  "Freelance",
  "Company",
  "GitHub",
];

interface ProjectEnrichment {
  title?: string;
  description: string;
  categories: ProjectCategory[];
  scopeLabel: string;
  role: string;
  liveUrl?: string;
  codeUrl?: string;
  tags?: string[];
  featured?: boolean;
  previewSubtitle?: string;
  overviewMarkdown?: string;
}

export const curatedCoreProjects: IProject[] = [
  {
    id: 101,
    slug: "sarkarsaathi",
    title: "SarkarSaathi",
    liveUrl: "https://sarkarsaathi.com",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.sarkarsaathi.app",
    codeUrl: "https://github.com/geekyasif",
    imageUrl: "/sarkarsaathi.png",
    description:
      "Fast, clutter-free platform for Indian government jobs, closing-soon deadlines, admit cards, results, answer keys, and schemes—shipped across Web and Google Play Store with Docker Compose, GHCR, Caddy, Cloudflare, Sentry, and Firebase.",
    tags: [
      "Docker Compose",
      "GHCR",
      "Caddy",
      "Cloudflare",
      "Sentry",
      "Firebase",
    ],
    categories: ["Personal"],
    category: "Personal",
    scopeLabel: "Personal • Web & Play Store",
    featured: true,
    role: "Sole founder & engineer: full-stack web platform, Android app published on Google Play Store, Docker Compose + GitHub Container Registry CI/CD, Caddy reverse proxy setup, Cloudflare monitoring, Sentry error tracking, and Firebase Auth & Analytics.",
    overviewMarkdown: `## Overview
**SarkarSaathi** ([sarkarsaathi.com](https://sarkarsaathi.com)) is a fast, clutter-free platform across **Web** and **Android ([Google Play Store](https://play.google.com/store/apps/details?id=com.sarkarsaathi.app))** helping Indian students and job seekers track government jobs, closing deadlines, admit cards, exam results, answer keys, and welfare schemes with direct links to official portals.

## Key Product Capabilities
- **Closing Soon & Smart Discovery:** Deadline-focused home screen, sector/qualification filters, saved notifications (*My Desk*), and exam calendar.
- **Mobile + Web Parity:** Built and published to Google Play Store (\`com.sarkarsaathi.app\`) alongside the responsive web portal.

## Architecture & Infrastructure
- **Containerized Delivery:** Built and shipped via **Docker Compose** using **GitHub Container Registry (GHCR)** images for reproducible server deployments.
- **Edge & Web Server:** Configured **Caddy** for automatic HTTPS and reverse proxying alongside **Cloudflare** for DNS, caching, and traffic monitoring.
- **Auth & Observability:** Integrated **Firebase Authentication & Analytics** for user access and behavior insights, plus **Sentry** for real-time production error tracking.`,
  },
  {
    id: 102,
    slug: "quickhelp-services",
    title: "QuickHelp Services",
    liveUrl: "https://www.quickhelpservices.com",
    codeUrl: "https://github.com/geekyasif",
    imageUrl: "",
    description:
      "Cross-platform local services marketplace (Web & Mobile) built with Nuxt, React Native, PostgreSQL, Node.js, and Koa—deployed with Docker Compose, GHCR, Caddy, Cloudflare, Sentry, and Firebase.",
    tags: ["Nuxt", "React Native", "Node.js", "Koa", "PostgreSQL"],
    categories: ["Personal"],
    category: "Personal",
    scopeLabel: "Personal • Web & Mobile",
    featured: true,
    role: "End-to-end product engineering across Nuxt web app, React Native mobile app, Node.js/Koa APIs, PostgreSQL schema design, Docker Compose + GHCR + Caddy deployment, Cloudflare monitoring, Sentry, and Firebase Auth/Analytics.",
    overviewMarkdown: `## Overview
**QuickHelp Services** is an active personal product connecting users directly with trusted local service professionals across both **Web** and **Mobile** platforms.

## Tech Stack & Architecture
- **Frontend & Mobile:** Building the web platform in **Nuxt** and the cross-platform mobile app in **React Native**.
- **Backend & Database:** Designing modular REST services in **Node.js + Koa** backed by **PostgreSQL**.
- **DevOps & Monitoring:** Containerized with **Docker Compose** and **GitHub Container Registry images**, served behind **Caddy** and **Cloudflare**, with **Sentry** error monitoring and **Firebase** for authentication and analytics.`,
  },
  {
    id: 103,
    slug: "theintelligentdev",
    title: "TheIntelligentDev",
    liveUrl: "https://geekyasif.github.io",
    codeUrl: "https://github.com/geekyasif",
    imageUrl: "",
    description:
      "Personal engineering brand and software development hub showcasing AI-assisted product engineering, architecture notes, and practical developer tooling.",
    tags: ["Product Brand", "Full Stack", "AI Workflows", "System Design"],
    categories: ["Personal"],
    category: "Personal",
    scopeLabel: "Personal • Brand & Studio",
    featured: true,
    role: "Creator & Software Engineer: shaping brand identity, technical direction, AI-augmented engineering workflows, and full-stack software products.",
    overviewMarkdown: `## Overview
**TheIntelligentDev** is my personal software development brand focused on building practical digital products, modern full-stack architectures, and AI-augmented engineering workflows.

## Focus Areas
- **Product Engineering:** Taking software concepts from architecture and UX to production deployment.
- **AI-Driven Development:** Combining LLMs, NLP pipelines, and modern AI coding workflows to ship higher-quality software faster.`,
  },
  {
    id: 104,
    slug: "pharmnex",
    title: "Pharmnex",
    liveUrl: "https://pharmnex.app/",
    codeUrl: "",
    imageUrl: "",
    description:
      "End-to-end pharmacy inventory management SaaS led as sole engineer—featuring backend architecture, frontend UI, AWS Lightsail deployment, job-scheduled reports/emails, real-time notifications, and subscription-level RBAC.",
    tags: ["React.js", "Node.js", "PostgreSQL", "AWS Lightsail", "RBAC"],
    categories: ["Freelance"],
    category: "Freelance",
    scopeLabel: "Freelance • Sole Lead",
    featured: true,
    role: "Lead & Sole Full Stack Engineer: end-to-end ownership of backend architecture, API & database design, frontend engineering, Jira sprint tracking, AWS Lightsail deployment, background job scheduling, real-time notifications, and subscription-level RBAC.",
    overviewMarkdown: `## Overview
**Pharmnex** ([pharmnex.app](https://pharmnex.app/)) is an end-to-end **pharmacy inventory management SaaS** where I held single-owner responsibility from initial architecture to production deployment.

## Engineering Ownership & Key Features
- **Backend & Database Architecture:** Designed the relational schema and REST APIs for inventory, billing, purchase orders, and server-side sorting/pagination on large datasets.
- **Subscription & RBAC:** Built multi-tier **subscription management** paired with **Role-Based Access Control (RBAC)** enforcing subscription-level permissions.
- **Automation & Real-Time Alerts:** Implemented **job scheduling** for automated report generation and email delivery, alongside **real-time notifications**.
- **Delivery & Operations:** Managed sprints and tasks via **Jira** and deployed production infrastructure on **AWS Lightsail**.`,
  },
  {
    id: 105,
    slug: "pickwatch",
    title: "Pickwatch",
    liveUrl: "https://pickwatch.com",
    codeUrl: "",
    imageUrl: "",
    description:
      "Current company platform for global sports analytics and predictions across Web (Vue.js, Nuxt.js) and Mobile (React Native), backed by Node.js, Koa, PostgreSQL, Sentry, Clarity, and Firebase Crashlytics.",
    tags: ["Vue.js", "Nuxt.js", "React Native", "Node.js", "Koa", "PostgreSQL"],
    categories: ["Company"],
    category: "Company",
    scopeLabel: "Company • Current Role",
    featured: true,
    role: "Software Engineer: developing web features in Vue.js/Nuxt.js, cross-platform mobile features in React Native, backend services with Node.js/Koa/PostgreSQL, and production observability with Sentry, Microsoft Clarity, and Firebase Crashlytics.",
    overviewMarkdown: `## Overview
**Pickwatch** is my current company project—a high-scale sports analytics and predictions platform serving users across web and mobile.

## Responsibilities & Stack
- **Web Platform:** Developing responsive, high-performance web features using **Vue.js** and **Nuxt.js**.
- **Mobile App:** Building cross-platform mobile experiences in **React Native**.
- **Backend Services:** Architecting APIs and optimized queries using **Node.js**, **Koa**, and **PostgreSQL**.
- **Observability:** Maintaining 99.9% reliability using **Sentry**, **Microsoft Clarity**, and **Firebase Crashlytics**.`,
  },
  {
    id: 106,
    slug: "cricradio",
    title: "CricRadio",
    liveUrl: "",
    codeUrl: "",
    imageUrl: "",
    description:
      "Previous company project (Lifease Solutions LLP)—high-traffic live cricket & CMS portal engineered with Next.js SSR/SSG, WebSockets for 10,000+ concurrent users, Redis caching, and AWS SNS push notifications.",
    tags: ["Next.js", "TypeScript", "WebSockets", "Redis", "Node.js", "MongoDB"],
    categories: ["Company"],
    category: "Company",
    scopeLabel: "Company • Previous Role",
    featured: true,
    role: "Jr. Full Stack Software Developer (Lifease Solutions LLP): led CMS & web development in Next.js/TypeScript, built a reusable component library, scaled Socket.io WebSockets for 10,000+ concurrent users, added Redis + GZIP caching, and integrated AWS SNS push notifications.",
    overviewMarkdown: `## Overview
**CricRadio** was my previous company project at **Lifease Solutions LLP**—a real-time cricket media platform and scalable CMS portal.

## Impact & Architecture
- **Frontend & Performance:** Built with **Next.js, React.js, TypeScript, and Ant Design** using SSR/SSG and code splitting, improving engagement by **30%** and cutting load times by **20%**.
- **Real-Time Scale:** Integrated **Socket.io WebSockets** supporting **10,000+ concurrent users** with **99.9% uptime**.
- **Backend Optimization:** Reduced API latency by **50%** with **Redis caching** and GZIP/ZLIB compression over **Node.js, Express.js, and MongoDB**, plus **AWS SNS** push notifications (+40% retention).`,
  },
];

export const projectEnrichmentMap: Record<string, ProjectEnrichment> = {
  sarkarsaathi: {
    description: curatedCoreProjects[0].description || "",
    categories: ["Personal"],
    scopeLabel: "Personal • Web & Play Store",
    role: curatedCoreProjects[0].role || "",
    liveUrl: "https://sarkarsaathi.com",
    featured: true,
    previewSubtitle: "Government Jobs, Admit Cards & Schemes — Web & Android",
  },
  "quickhelp-services": {
    description: curatedCoreProjects[1].description || "",
    categories: ["Personal"],
    scopeLabel: "Personal • Web & Mobile",
    role: curatedCoreProjects[1].role || "",
    liveUrl: "https://www.quickhelpservices.com",
    tags: ["Nuxt", "React Native", "Node.js", "Koa", "PostgreSQL"],
    featured: true,
    previewSubtitle: "Local Services Marketplace Across Web & Mobile",
  },
  theintelligentdev: {
    description: curatedCoreProjects[2].description || "",
    categories: ["Personal"],
    scopeLabel: "Personal • Brand & Studio",
    role: curatedCoreProjects[2].role || "",
    featured: true,
    previewSubtitle: "Software Engineering Brand & AI-Augmented Product Studio",
  },
  pharmnex: {
    description: curatedCoreProjects[3].description || "",
    categories: ["Freelance"],
    scopeLabel: "Freelance • Sole Lead",
    role: curatedCoreProjects[3].role || "",
    liveUrl: "https://pharmnex.app/",
    codeUrl: "",
    tags: ["React.js", "Node.js", "PostgreSQL", "AWS Lightsail", "RBAC"],
    featured: true,
    previewSubtitle: "End-to-End Pharmacy Inventory, Billing & RBAC SaaS",
  },
  pickwatch: {
    description: curatedCoreProjects[4].description || "",
    categories: ["Company"],
    scopeLabel: "Company • Current Role",
    role: curatedCoreProjects[4].role || "",
    featured: true,
    previewSubtitle: "Global Sports Analytics & Predictions Platform",
  },
  cricradio: {
    description: curatedCoreProjects[5].description || "",
    categories: ["Company"],
    scopeLabel: "Company • Previous Role",
    role: curatedCoreProjects[5].role || "",
    featured: true,
    previewSubtitle: "Live Cricket Media & Real-Time CMS Portal",
  },
  "news-sentiment-analysis": {
    description:
      "Financial & news sentiment pipeline combining TextBlob, VADER, and FinBERT NLP models with a Flask API and React dashboard.",
    categories: ["GitHub"],
    scopeLabel: "GitHub • AI / NLP",
    role: "Backend NLP pipeline design, Flask REST API development, and sentiment scoring integration.",
    previewSubtitle: "Real-Time Financial & News Sentiment Scoring Engine",
  },
  "realtime-polling-system-using-kafka": {
    description:
      "Event-driven real-time polling platform powered by Apache Kafka, Node.js stream consumers, and live React result updates.",
    categories: ["GitHub"],
    scopeLabel: "GitHub • Distributed Systems",
    role: "Event-driven backend architecture with Kafka producers/consumers, Node.js APIs, and live UI updates.",
    previewSubtitle: "Distributed Event-Driven Live Polling & Vote Streaming",
  },
  "campus-connect": {
    description:
      "A platform that connects students within a campus to share resources, discuss topics, and collaborate on projects.",
    categories: ["GitHub"],
    scopeLabel: "GitHub • Web App",
    role: "End-to-end Frontend & Firebase architecture, state management with Redux Toolkit, and responsive Tailwind UI.",
  },
  "openinapp-board-dashboard": {
    description:
      "An analytics and task management dashboard designed for clean KPI visualization and fast daily workflow tracking.",
    categories: ["GitHub"],
    scopeLabel: "GitHub • Dashboard",
    role: "Next.js 13 UI engineering, responsive dashboard layout, and data visualization components.",
  },
  "food-truck": {
    description:
      "An online food truck ordering platform allowing users to browse menus, customize orders, and track updates in real time.",
    categories: ["GitHub"],
    scopeLabel: "GitHub • Web App",
    role: "Full Stack Next.js 13 & Firebase implementation, cart state management, and real-time order updates.",
  },
  getmynotes: {
    description:
      "A note-sharing platform for university students to upload, organize, and access curated study materials.",
    categories: ["GitHub"],
    scopeLabel: "GitHub • Web App",
    role: "React.js application architecture, Firebase authentication/storage, and Redux Toolkit state sync.",
  },
  "amazon-clone": {
    description:
      "Full-featured e-commerce web app with user authentication, product catalog browsing, and persistent shopping cart.",
    categories: ["GitHub"],
    scopeLabel: "GitHub • E-Commerce",
    role: "Next.js frontend architecture, Firebase auth integration, and Redux cart state management.",
  },
  chatty: {
    description:
      "Real-time group messaging application powered by Socket.io WebSockets for instant multi-user communication.",
    categories: ["GitHub"],
    scopeLabel: "GitHub • WebSockets",
    role: "Real-time WebSocket server with Node.js/Socket.io and responsive React chat client.",
  },
  "online-compiler": {
    description:
      "Browser-based multi-language code editor and execution environment built with React and Monaco Editor.",
    categories: ["GitHub"],
    scopeLabel: "GitHub • Dev Tool",
    role: "Monaco Editor integration, code execution API orchestration, and interactive output pane.",
  },
  geekcss: {
    description:
      "Lightweight custom CSS component library bundled with Webpack for reusable, zero-bloat UI primitives.",
    categories: ["GitHub"],
    scopeLabel: "GitHub • Library",
    role: "CSS architecture, custom utility/component tokens, and Webpack build pipeline configuration.",
  },
  "scaler-frontend-task": {
    description:
      "Frontend engineering challenge showcasing modern Next.js architecture, clean component composition, and responsive UI.",
    categories: ["GitHub"],
    scopeLabel: "GitHub • Frontend",
    role: "UI implementation in Next.js, React, and Tailwind CSS.",
  },
  "online-pizza-delivery": {
    description:
      "Online pizza ordering platform featuring authentication, menu customization, and live order tracking.",
    categories: ["GitHub"],
    scopeLabel: "GitHub • Web App",
    role: "React frontend, Node.js backend integration, and Firebase order state tracking.",
  },
  "codedamn-clone": {
    description:
      "Interactive developer learning platform concept inspired by Codedamn with structured tracks and coding exercises.",
    categories: ["GitHub"],
    scopeLabel: "GitHub • Concept",
    role: "Next.js & Tailwind CSS UI architecture and Firebase integration.",
  },
};

export const fallbackProjects: IProject[] = [
  ...curatedCoreProjects,
  {
    id: 14,
    slug: "news-sentiment-analysis",
    codeUrl: "https://github.com/geekyasif/sentiment-analysis-backend-task",
    liveUrl: "https://github.com/geekyasif/sentiment-analysis-backend-task",
    imageUrl: "",
    title: "News Sentiment Analysis System",
    tags: ["Flask", "React.js", "TextBlob", "VADER", "FinBERT"],
  },
  {
    id: 15,
    slug: "realtime-polling-system-using-kafka",
    codeUrl: "https://github.com/asifatlifease/pollpe_mohdasif",
    liveUrl: "https://github.com/asifatlifease/pollpe_mohdasif",
    imageUrl: "",
    title: "Real-Time Polling System (Kafka-based)",
    tags: ["Node.js", "Kafka", "React.js"],
  },
  {
    id: 1,
    slug: "campus-connect",
    codeUrl: "https://github.com/geekyasif/campus-connect-frontend",
    liveUrl: "https://connectcampus.vercel.app/",
    imageUrl: "/campus_connect.png",
    title: "Campus Connect",
    description:
      "A platform that connects students within a campus to share resources, discuss topics, and collaborate on projects.",
    tags: ["React.js", "Firebase", "Tailwindcss", "Redux Toolkit"],
  },
  {
    id: 3,
    slug: "food-truck",
    codeUrl: "https://github.com/geekyasif/tif-foodtruck",
    liveUrl: "https://tif-foodtruck.vercel.app/",
    imageUrl: "/foodtruck.png",
    title: "Food Truck",
    description:
      "An online food truck ordering platform that allows users to browse and order food items with real-time updates.",
    tags: ["Next.js - 13", "Firebase", "Tailwindcss", "Redux Toolkit"],
  },
];

export const heroHighlights = [
  {
    id: "exp",
    title: "3+",
    subtitle: "Years Experience",
    iconName: "briefcase" as const,
  },
  {
    id: "stack",
    title: "Full Stack + Mobile",
    subtitle: "Web • Play Store • Backend",
    iconName: "layers" as const,
  },
  {
    id: "product",
    title: "AI-Augmented",
    subtitle: "Rapid MVP to Production",
    iconName: "heart" as const,
  },
  {
    id: "team",
    title: "Production Infra",
    subtitle: "Docker • Caddy • Cloudflare • AWS",
    iconName: "users" as const,
  },
];

export const aboutPillars = [
  {
    title: "Build",
    description:
      "Turn product ideas into live web and mobile apps using modern full-stack and AI-assisted workflows.",
    iconName: "code" as const,
  },
  {
    title: "Solve",
    description:
      "Architect RBAC, job queues, real-time sockets, and NLP/LLM pipelines for real-world bottlenecks.",
    iconName: "lightbulb" as const,
  },
  {
    title: "Ship",
    description:
      "Deploy reliably with Docker Compose, GHCR, Caddy, Cloudflare, AWS Lightsail, Sentry, and Firebase.",
    iconName: "rocket" as const,
  },
];

export interface StackCategoryData {
  id: string;
  title: string;
  description: string;
  iconName: "layout" | "server" | "database" | "wrench";
  items: Array<{ name: string; iconKey: string }>;
}

export const stackCategories: StackCategoryData[] = [
  {
    id: "frontend",
    title: "Frontend & Mobile",
    description: "Responsive web platforms and cross-platform mobile apps.",
    iconName: "layout",
    items: [
      { name: "React", iconKey: "react" },
      { name: "Vue", iconKey: "vue" },
      { name: "Nuxt", iconKey: "nuxt" },
      { name: "Next.js", iconKey: "nextjs" },
      { name: "React Native", iconKey: "reactnative" },
      { name: "Tailwind", iconKey: "tailwind" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Databases",
    description: "Scalable APIs, real-time sockets, queues, and relational/NoSQL stores.",
    iconName: "server",
    items: [
      { name: "Node.js", iconKey: "nodejs" },
      { name: "Koa", iconKey: "koa" },
      { name: "Express", iconKey: "express" },
      { name: "PostgreSQL", iconKey: "postgresql" },
      { name: "MongoDB", iconKey: "mongodb" },
      { name: "Redis", iconKey: "redis" },
    ],
  },
  {
    id: "devops",
    title: "DevOps, Cloud & Monitoring",
    description: "Containerized deployments, edge routing, analytics, and error tracking.",
    iconName: "database",
    items: [
      { name: "Docker", iconKey: "docker" },
      { name: "Caddy", iconKey: "caddy" },
      { name: "Cloudflare", iconKey: "cloudflare" },
      { name: "AWS", iconKey: "aws" },
      { name: "Sentry", iconKey: "sentry" },
      { name: "Firebase", iconKey: "firebase" },
    ],
  },
  {
    id: "ai",
    title: "AI Engineering & Workflow",
    description: "Using AI tooling, LLM APIs, and NLP pipelines to build smarter products faster.",
    iconName: "wrench",
    items: [
      { name: "LLM APIs", iconKey: "openai" },
      { name: "AI Agents", iconKey: "aiagent" },
      { name: "FinBERT / NLP", iconKey: "nlp" },
      { name: "Python", iconKey: "python" },
      { name: "TypeScript", iconKey: "typescript" },
      { name: "GitHub Actions", iconKey: "githubactions" },
    ],
  },
];

export interface ServiceItemData {
  id: string;
  title: string;
  description: string;
  iconName: "code" | "smartphone" | "layers" | "gitbranch" | "plug" | "cloud";
}

export const servicesList: ServiceItemData[] = [
  {
    id: "web",
    title: "Web & SaaS Engineering",
    description:
      "End-to-end web platforms and multi-tenant SaaS with React, Next.js, Vue/Nuxt, Node.js/Koa, and PostgreSQL.",
    iconName: "code",
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    description:
      "Cross-platform iOS & Android apps with React Native—built, tested, and shipped to Google Play Store.",
    iconName: "smartphone",
  },
  {
    id: "ai",
    title: "AI-Powered Product Building",
    description:
      "Integrating LLMs, NLP sentiment pipelines, smart recommendations, and AI-assisted workflows to accelerate delivery.",
    iconName: "layers",
  },
  {
    id: "system",
    title: "Backend Architecture & RBAC",
    description:
      "Database design, subscription-level RBAC permissions, job scheduling, and WebSockets for real-time updates.",
    iconName: "gitbranch",
  },
  {
    id: "api",
    title: "API & Payment Integrations",
    description:
      "Custom REST APIs, automated report/email pipelines, Razorpay subscriptions, and Firebase Auth/Analytics.",
    iconName: "plug",
  },
  {
    id: "devops",
    title: "Docker, Caddy & Cloud Ops",
    description:
      "Containerized Docker Compose + GHCR releases, Caddy reverse proxy, AWS Lightsail, Cloudflare, and Sentry monitoring.",
    iconName: "cloud",
  },
];
