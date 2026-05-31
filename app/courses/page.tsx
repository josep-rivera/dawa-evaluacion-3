import { getCourses } from "@/lib/store";
import { CourseCard } from "@/components/course-card";
import { CourseGrid } from "@/components/course-grid";

export default function CoursesPage() {
  const courses = getCourses();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Cursos</h1>
        <p className="text-muted-foreground">
          Expluestra selección de cursos disponibles
        </p>
      </div>

      {courses.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <p className="text-lg text-muted-foreground">
            No hay cursos disponibles en este momento.
          </p>
          <p className="text-sm text-muted-foreground">
            Vuelve más tarde o crea un nuevo curso desde el dashboard.
          </p>
        </div>
      ) : (
        <CourseGrid>
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </CourseGrid>
      )}
    </div>
  );
}
