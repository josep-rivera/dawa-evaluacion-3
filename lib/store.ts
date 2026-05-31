import { Course, CreateCourseInput } from "./types";

const courses: Course[] = [
  {
    id: "1",
    nombre: "Introducción a React",
    descripcion:
      "Aprende los fundamentos de React desde cero. Componentes, hooks, estado y más.",
    instructor: "María García",
    duracion: "40 horas",
    nivel: "Principiante",
    categoria: "Frontend",
    imagen: "https://picsum.photos/seed/react/400/250",
    estado: "Activo",
    creadoEn: "2025-01-15T10:00:00Z",
  },
  {
    id: "2",
    nombre: "Node.js Avanzado",
    descripcion:
      "Domina Node.js con patrones avanzados, streams, clústeres y optimización.",
    instructor: "Carlos López",
    duracion: "60 horas",
    nivel: "Avanzado",
    categoria: "Backend",
    imagen: "https://picsum.photos/seed/node/400/250",
    estado: "En Progreso",
    creadoEn: "2025-02-20T14:30:00Z",
  },
  {
    id: "3",
    nombre: "TypeScript Profesional",
    descripcion:
      "De JavaScript a TypeScript: tipos genéricos, utilidades, decorators y más.",
    instructor: "Ana Martínez",
    duracion: "35 horas",
    nivel: "Intermedio",
    categoria: "Lenguajes",
    imagen: "https://picsum.photos/seed/ts/400/250",
    estado: "Activo",
    creadoEn: "2025-03-10T09:00:00Z",
  },
  {
    id: "4",
    nombre: "Docker y Kubernetes",
    descripcion:
      "Containerización y orquestación de aplicaciones modernas en producción.",
    instructor: "Pedro Sánchez",
    duracion: "50 horas",
    nivel: "Intermedio",
    categoria: "DevOps",
    imagen: "https://picsum.photos/seed/docker/400/250",
    estado: "Finalizado",
    creadoEn: "2025-01-05T08:00:00Z",
  },
  {
    id: "5",
    nombre: "Next.js 15 de Cero a Experto",
    descripcion:
      "App Router, Server Components, streaming, ISR y despliegue en producción.",
    instructor: "Laura Fernández",
    duracion: "45 horas",
    nivel: "Intermedio",
    categoria: "Frontend",
    imagen: "https://picsum.photos/seed/nextjs/400/250",
    estado: "Activo",
    creadoEn: "2025-04-01T11:00:00Z",
  },
  {
    id: "6",
    nombre: "PostgreSQL para Desarrolladores",
    descripcion:
      "Consultas avanzadas, indexación, particiones, triggers y optimización.",
    instructor: "Roberto Díaz",
    duracion: "30 horas",
    nivel: "Intermedio",
    categoria: "Bases de Datos",
    imagen: "https://picsum.photos/seed/postgres/400/250",
    estado: "En Progreso",
    creadoEn: "2025-03-25T16:00:00Z",
  },
];

export function getCourses(): Course[] {
  return courses;
}

export function getCourseById(id: string): Course | undefined {
  return courses.find((c) => c.id === id);
}

export function createCourse(input: CreateCourseInput): Course {
  const course: Course = {
    ...input,
    id: String(Date.now()),
    creadoEn: new Date().toISOString(),
  };
  courses.push(course);
  return course;
}
