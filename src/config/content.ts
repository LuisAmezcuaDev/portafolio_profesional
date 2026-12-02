import {
  Activity,
  AppWindow,
  Dumbbell,
  FileCode2,
  HeartPulse,
  LayoutTemplate,
  Search,
  ShoppingCart,
  Workflow,
  CodeXml,
} from "lucide-react";
import type { ProjectDefinition, ServiceDefinition, StackGroup } from "@/types";

/**
 * Estructura de servicios, proyectos y stack.
 * Los textos traducibles viven en /messages/{es,en}.json bajo la misma clave (id).
 */

export const services: readonly ServiceDefinition[] = [
  { id: "web", icon: ShoppingCart, featured: true },
  { id: "seo", icon: Search, featured: false },
  { id: "apps", icon: AppWindow, featured: false },
];

export const projects: readonly ProjectDefinition[] = [
  {
    id: "fitness",
    icon: Dumbbell,
    status: "active",
    stack: ["Python", "Django", "HTMX", "CSS"],
    image: null,
    demoUrl: null,
    layout: "lg:col-span-7",
  },
  {
    id: "seo",
    icon: Activity,
    status: "case",
    stack: ["WordPress", "Rank Math", "Google Search Console", "Google Analytics 4"],
    image: null,
    demoUrl: null,
    layout: "lg:col-span-5",
  },
  {
    id: "health",
    icon: HeartPulse,
    status: "mvp",
    stack: ["Python", "Django", "HTML", "CSS", "JavaScript"],
    image: null,
    demoUrl: null,
    layout: "lg:col-span-5",
  },
  {
    id: "templates",
    icon: LayoutTemplate,
    status: "web",
    stack: ["Next.js", "Tailwind CSS", "WordPress"],
    image: null,
    demoUrl: null,
    layout: "lg:col-span-7",
  },
];

export const stackGroups: readonly StackGroup[] = [
  {
    id: "development",
    icon: CodeXml,
    items: ["Next.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "HTMX", "Python", "Django"],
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
    items: ["Git", "GitHub", "Railway", "Render", "Postman"],
    layout: "lg:col-span-5",
  },
];
