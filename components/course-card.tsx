import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ActionButton } from "@/components/action-button";
import { StatusBadge } from "@/components/status-badge";
import type { Course } from "@/lib/types";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden">
      <div className="relative aspect-video w-full">
        <Image
          src={course.imagen}
          alt={course.nombre}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <CardHeader className="flex-1">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="outline">{course.categoria}</Badge>
          <StatusBadge status={course.estado} />
        </div>
        <CardTitle className="line-clamp-1 text-lg">{course.nombre}</CardTitle>
        <CardDescription className="line-clamp-2">
          {course.descripcion}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground">
          Instructor: {course.instructor}
        </p>
        <p className="text-sm text-muted-foreground">
          {course.duracion} · {course.nivel}
        </p>
      </CardContent>
      <CardFooter>
        <ActionButton variant="primary" className="w-full">
          Ver Detalles
        </ActionButton>
      </CardFooter>
    </Card>
  );
}
