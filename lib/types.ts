export interface Course {
  id: string;
  nombre: string;
  descripcion: string;
  instructor: string;
  duracion: string;
  nivel: "Principiante" | "Intermedio" | "Avanzado";
  categoria: string;
  imagen: string;
  estado: "Activo" | "En Progreso" | "Finalizado";
  creadoEn: string;
}

export type CreateCourseInput = Omit<Course, "id" | "creadoEn">;
