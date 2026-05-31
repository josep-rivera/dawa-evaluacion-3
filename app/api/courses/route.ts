import { NextRequest, NextResponse } from "next/server";
import { getCourses, createCourse } from "@/lib/store";

export async function GET() {
  const courses = getCourses();
  return NextResponse.json(courses);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const requiredFields = [
      "nombre",
      "descripcion",
      "instructor",
      "duracion",
      "nivel",
      "categoria",
    ];
    const missing = requiredFields.filter(
      (field) => !body[field] || String(body[field]).trim() === ""
    );

    if (missing.length > 0) {
      return NextResponse.json(
        { error: `Campos requeridos faltantes: ${missing.join(", ")}` },
        { status: 400 }
      );
    }

    const validLevels = ["Principiante", "Intermedio", "Avanzado"];
    if (!validLevels.includes(body.nivel)) {
      return NextResponse.json(
        { error: `Nivel inválido. Use: ${validLevels.join(", ")}` },
        { status: 400 }
      );
    }

    const course = createCourse({
      nombre: body.nombre,
      descripcion: body.descripcion,
      instructor: body.instructor,
      duracion: body.duracion,
      nivel: body.nivel,
      categoria: body.categoria,
      imagen: body.imagen || "https://picsum.photos/seed/default/400/250",
      estado: body.estado || "Activo",
    });

    return NextResponse.json(course, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Error al procesar la solicitud" },
      { status: 400 }
    );
  }
}
