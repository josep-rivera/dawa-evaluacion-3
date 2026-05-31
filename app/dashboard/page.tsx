import { getCourses } from "@/lib/store";
import { CourseForm } from "@/components/course-form";
import { StatusBadge } from "@/components/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function DashboardPage() {
  const courses = getCourses();
  const total = courses.length;
  const activos = courses.filter((c) => c.estado === "Activo").length;
  const enProgreso = courses.filter((c) => c.estado === "En Progreso").length;
  const finalizados = courses.filter((c) => c.estado === "Finalizado").length;

  const metrics = [
    { label: "Total", value: total, description: "Cursos registrados" },
    { label: "Activos", value: activos, description: "Cursos en activo" },
    {
      label: "En Progreso",
      value: enProgreso,
      description: "Cursos en progreso",
    },
    {
      label: "Finalizados",
      value: finalizados,
      description: "Cursos completados",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Gestiona tus cursos y revisa las métricas
        </p>
      </div>

      {/* Metrics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {metric.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{metric.value}</p>
              <p className="text-xs text-muted-foreground">
                {metric.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="courses">
        <TabsList>
          <TabsTrigger value="courses">Cursos</TabsTrigger>
          <TabsTrigger value="create">Crear Curso</TabsTrigger>
        </TabsList>

        <TabsContent value="courses" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Lista de Cursos</CardTitle>
            </CardHeader>
            <CardContent>
              {courses.length === 0 ? (
                <p className="text-muted-foreground">
                  No hay cursos registrados.
                </p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nombre</TableHead>
                      <TableHead>Instructor</TableHead>
                      <TableHead>Categoría</TableHead>
                      <TableHead>Nivel</TableHead>
                      <TableHead>Estado</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {courses.map((course) => (
                      <TableRow key={course.id}>
                        <TableCell className="font-medium">
                          {course.nombre}
                        </TableCell>
                        <TableCell>{course.instructor}</TableCell>
                        <TableCell>{course.categoria}</TableCell>
                        <TableCell>{course.nivel}</TableCell>
                        <TableCell>
                          <StatusBadge status={course.estado} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="create" className="mt-6">
          <CourseForm />
        </TabsContent>
      </Tabs>
    </div>
  );
}
