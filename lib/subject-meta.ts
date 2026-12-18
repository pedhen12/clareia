import type { Subject } from "./types";

/** Metadados de exibição — importe isto em vez de duplicar mapas por página. */
export const SUBJECT_INFO: Record<
  Subject,
  { name: string; description: string; icon: string }
> = {
  matematica: {
    name: "Matemática",
    description: "Álgebra, geometria, estatística e mais",
    icon: "📐",
  },
  portugues: {
    name: "Português",
    description: "Literatura, gramática e interpretação",
    icon: "📖",
  },
  historia: {
    name: "História",
    description: "História do Brasil e do mundo",
    icon: "🏛️",
  },
  geografia: {
    name: "Geografia",
    description: "Clima, continentes e demografia",
    icon: "🌍",
  },
  ciencias: {
    name: "Ciências",
    description: "Biologia, física, química e natureza",
    icon: "🔬",
  },
  ingles: {
    name: "Inglês",
    description: "Vocabulário e gramática inglesa",
    icon: "🌐",
  },
};

/** Ordem padrão na home, /subjects, busca e rodapé. */
export const SUBJECT_ORDER: Subject[] = [
  "matematica",
  "portugues",
  "historia",
  "geografia",
  "ciencias",
  "ingles",
];

/** Gradiente do banner em /subjects/[subject]. */
export const SUBJECT_GRADIENT: Record<Subject, string> = {
  matematica: "from-blue-600 to-blue-700",
  portugues: "from-green-600 to-green-700",
  historia: "from-amber-600 to-amber-700",
  geografia: "from-emerald-600 to-emerald-700",
  ciencias: "from-teal-600 to-cyan-700",
  ingles: "from-purple-600 to-purple-700",
};
