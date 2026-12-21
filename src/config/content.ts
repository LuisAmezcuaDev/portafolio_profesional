import {
  Activity,
  AppWindow,
  CloudSun,
  CodeXml,
  Dumbbell,
  FileCode2,
  HeartPulse,
  LayoutTemplate,
  Search,
  MonitorSmartphone,
  ShoppingCart,
  Workflow,
  Wrench,
} from "lucide-react";
import type { ProjectDefinition, ServiceDefinition, StackGroup } from "@/types";

/**
 * Estructura de servicios, proyectos y stack.
 * Los textos traducibles viven en /messages/{es,en}.json bajo la misma clave (id).
 * Las URLs traducidas viven en src/config/routes.ts.
 */

export const services: readonly ServiceDefinition[] = [
  { id: "websites", icon: MonitorSmartphone, featured: true, offer: "packages", relatedProjects: ["templates", "seo"] },
  { id: "web", icon: ShoppingCart, featured: true, offer: "packages", relatedProjects: ["templates", "seo"] },
  { id: "seo", icon: Search, featured: false, offer: "deliverables", relatedProjects: ["seo", "templates"] },
  { id: "apps", icon: AppWindow, featured: false, offer: "deliverables", relatedProjects: ["fitness", "health", "weather"] },
  { id: "maintenance", icon: Wrench, featured: false, offer: "plans", relatedProjects: [] },
];

/**
 * Proyectos. El orden de este arreglo es el orden en que aparecen.
 *
 * PENDIENTE por proyecto:
 * - repository: cambia { type: "profile" } por { type: "repo", url: "https://github.com/LuisAmezcuaDev/<repo>" }
 *   cuando tengas la URL exacta del repositorio. Mientras tanto se enlaza tu perfil de GitHub.
 * - screenshots: agrega las capturas en /public/images/projects/ y regístralas aquí.
 * - status: confirma que el estatus de cada proyecto sea el correcto.
 */
export const projects: readonly ProjectDefinition[] = [
  {
    id: "fitness",
    icon: Dumbbell,
    status: "in-progress",
    category: "webApp",
    featured: true,
    stack: ["Python", "Django", "HTMX", "CSS"],
    repository: { type: "profile" },
    screenshots: [],
    demoUrl: null,
    relatedService: "apps",
  },
  {
    id: "seo",
    icon: Activity,
    status: "in-progress",
    category: "seoCase",
    featured: true,
    stack: ["WordPress", "Rank Math", "Google Search Console", "Google Analytics 4"],
    repository: { type: "private" },
    screenshots: [],
    demoUrl: null,
    relatedService: "seo",
  },
  {
    id: "health",
    icon: HeartPulse,
    status: "prototype",
    category: "mobileApp",
    featured: true,
    // TataLu: app móvil en React Native + Firebase (no es aplicación web).
    stack: ["React Native", "JavaScript", "Firebase", "Firestore"],
    repository: { type: "profile" },
    screenshots: [],
    demoUrl: null,
    relatedService: "apps",
  },
  {
    id: "templates",
    icon: LayoutTemplate,
    status: "completed",
    category: "web",
    featured: true,
    stack: ["Next.js", "Tailwind CSS", "WordPress"],
    repository: { type: "profile" },
    screenshots: [],
    demoUrl: null,
    relatedService: "web",
  },
  {
    id: "weather",
    icon: CloudSun,
    status: "completed",
    category: "kotlinApp",
    featured: false,
    stack: ["Kotlin", "Open-Meteo API", "CONAGUA"],
    repository: { type: "profile" },
    screenshots: [],
    demoUrl: null,
    relatedService: "apps",
  },
];

export const featuredProjects = projects.filter((project) => project.featured).slice(0, 4);

export function getProject(id: ProjectDefinition["id"]): ProjectDefinition {
  const project = projects.find((item) => item.id === id);
  if (!project) throw new Error(`Proyecto no encontrado: ${id}`);
  return project;
}

export function getService(id: ServiceDefinition["id"]): ServiceDefinition {
  const service = services.find((item) => item.id === id);
  if (!service) throw new Error(`Servicio no encontrado: ${id}`);
  return service;
}

export const stackGroups: readonly StackGroup[] = [
  {
    id: "development",
    icon: CodeXml,
    items: ["Next.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "HTMX", "Python", "Django", "Kotlin"],
    layout: "lg:col-span-12",
  },
  {
    id: "cms",
    icon: FileCode2,
    items: [
      "WordPress",
      "WooCommerce",
      "Rank Math",
      "Google Analytics 4",
      "Google Search Console",
      "Google Business Profile",
    ],
    layout: "lg:col-span-7",
  },
  {
    id: "workflow",
    icon: Workflow,
    items: ["Git", "GitHub", "Railway", "Cloudflare", "Render", "Postman"],
    layout: "lg:col-span-5",
  },
];
