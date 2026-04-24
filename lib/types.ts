// ── Leaf unit ────────────────────────────────────────────────────────────────
export interface QA {
  id: string;
  question: string;
  answer: string;
  createdAt: number;
}

// ── Nested store ──────────────────────────────────────────────────────────────
// Data.subjects[subject][topic] = QA[]
export interface SubjectMap {
  [topic: string]: QA[];
}

export interface Data {
  subjects: {
    [subject: string]: SubjectMap;
  };
}

// ── Legacy (flat list used in v1) — kept for migration only ──────────────────
export interface LegacyQuestion {
  id: string;
  question: string;
  answer: string;
  createdAt: number;
}

// ── Convenience re-export so old imports still compile ────────────────────────
export type Question = QA;
