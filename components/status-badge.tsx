import { Badge } from "@/components/ui/badge";

type Status = "Activo" | "En Progreso" | "Finalizado";

interface StatusBadgeProps {
  status: Status;
}

const variantMap: Record<Status, { className: string }> = {
  Activo: { className: "bg-green-100 text-green-800 hover:bg-green-100" },
  "En Progreso": {
    className: "bg-yellow-100 text-yellow-800 hover:bg-yellow-100",
  },
  Finalizado: { className: "bg-gray-100 text-gray-800 hover:bg-gray-100" },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <Badge variant="secondary" className={variantMap[status].className}>
      {status}
    </Badge>
  );
}
