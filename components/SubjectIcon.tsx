"use client";

import {
  BookOpen,
  Calculator,
  FlaskConical,
  Globe2,
  Landmark,
  Languages,
  type LucideIcon,
} from "lucide-react";
import type { Subject } from "@/lib/types";

const ICONS: Record<Subject, LucideIcon> = {
  matematica: Calculator,
  portugues: BookOpen,
  historia: Landmark,
  geografia: Globe2,
  ciencias: FlaskConical,
  ingles: Languages,
};

/** Ícone vetorial de uma matéria. Substitui os emojis do começo do projeto. */
export function SubjectIcon({
  subject,
  className = "h-5 w-5",
  strokeWidth = 1.75,
}: {
  subject: Subject;
  className?: string;
  strokeWidth?: number;
}) {
  const Icon = ICONS[subject] ?? BookOpen;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
