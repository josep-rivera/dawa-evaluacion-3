import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center">
      <main className="flex flex-1 w-full flex-col items-center justify-center gap-8 px-6 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Plataforma de Cursos
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Gestiona y explora cursos en línea. Descubre nuevos temas, sigue tu
          progreso y mantente al día con las últimas tecnologías.
        </p>
        <div className="flex gap-4">
          <Link href="/courses" className={buttonVariants({ size: "lg" })}>
            Ver Cursos
          </Link>
          <Link
            href="/dashboard"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            Dashboard
          </Link>
        </div>
      </main>
    </div>
  );
}
