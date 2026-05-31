"use client";

import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";

interface ActionButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
}

export function ActionButton({
  children,
  variant = "primary",
  loading = false,
  disabled = false,
  onClick,
  type = "button",
  className,
}: ActionButtonProps) {
  return (
    <Button
      type={type}
      variant={variant === "primary" ? "default" : "outline"}
      disabled={disabled || loading}
      onClick={onClick}
      className={className}
    >
      {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {children}
    </Button>
  );
}
