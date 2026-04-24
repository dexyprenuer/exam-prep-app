import { Data, QA, LegacyQuestion } from "./types";
import { SEED_DATA } from "./seedData";

// ── Storage keys ──────────────────────────────────────────────────────────────
const DATA_KEY = "studyflip_v2";          // nested data (new)
const LEGACY_KEY = "studyflip_questions"; // flat array (old)
const LEGACY_SEEDED_KEY = "studyflip_seeded";

// ── Default structure ─────────────────────────────────────────────────────────
const DEFAULT_SUBJECTS = ["English 1st", "English 2nd"];
const DEFAULT_TOPICS = ["Poems", "Stories", "Dialogue", "Table Matching", "Rearrangement", "MCQs"];

function buildEmpty(): Data {
  const subjects: Data["subjects"] = {};
  for (const s of DEFAULT_SUBJECTS) {
    subjects[s] = {};
    for (const t of DEFAULT_TOPICS) subjects[s][t] = [];
  }
  return { subjects };
}

// ── Migration: v1 flat array → v2 nested ─────────────────────────────────────
function migrate(): Data | null {
  try {
    const raw = localStorage.getItem(LEGACY_KEY);
    if (!raw) return null;
    const flat = JSON.parse(raw) as LegacyQuestion[];
    if (!Array.isArray(flat) || flat.length === 0) return null;

    const base = buildEmpty();
    if (!base.subjects["General"]) base.subjects["General"] = {};
    base.subjects["General"]["All"] = flat.map((q) => ({
      id: q.id,
      question: q.question,
      answer: q.answer,
      createdAt: q.createdAt,
    }));

    localStorage.removeItem(LEGACY_KEY);
    localStorage.removeItem(LEGACY_SEEDED_KEY);
    return base;
  } catch {
    return null;
  }
}

// ── Core helpers ──────────────────────────────────────────────────────────────
export function getData(): Data {
  if (typeof window === "undefined") return buildEmpty();

  try {
    const raw = localStorage.getItem(DATA_KEY);

    if (!raw) {
      const migrated = migrate();
      if (migrated) {
        migrated.subjects["English 1st"] = migrated.subjects["English 1st"] ?? {};
        migrated.subjects["English 1st"]["Poems"] = SEED_DATA.subjects["English 1st"]["Poems"];
        saveData(migrated);
        return migrated;
      }
      saveData(SEED_DATA);
      return SEED_DATA;
    }

    return JSON.parse(raw) as Data;
  } catch {
    return buildEmpty();
  }
}

export function saveData(data: Data): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(DATA_KEY, JSON.stringify(data));
  } catch {
    console.error("studyflip: failed to persist data");
  }
}

// ── Topic-scoped helpers ──────────────────────────────────────────────────────
export function getQuestions(subject: string, topic: string): QA[] {
  const data = getData();
  return data.subjects[subject]?.[topic] ?? [];
}

export function saveQuestions(subject: string, topic: string, questions: QA[]): void {
  const data = getData();
  if (!data.subjects[subject]) data.subjects[subject] = {};
  data.subjects[subject][topic] = questions;
  saveData(data);
}

// ── Subject / topic management ────────────────────────────────────────────────
export function getSubjects(): string[] {
  return Object.keys(getData().subjects);
}

export function addSubject(name: string): void {
  const data = getData();
  if (!data.subjects[name]) {
    data.subjects[name] = {};
    for (const t of DEFAULT_TOPICS) data.subjects[name][t] = [];
  }
  saveData(data);
}

export function getTopics(subject: string): string[] {
  const data = getData();
  return Object.keys(data.subjects[subject] ?? {});
}

export function addTopic(subject: string, topic: string): void {
  const data = getData();
  if (!data.subjects[subject]) data.subjects[subject] = {};
  if (!data.subjects[subject][topic]) data.subjects[subject][topic] = [];
  saveData(data);
}

export function getQuestionCount(subject: string, topic?: string): number {
  const data = getData();
  if (!data.subjects[subject]) return 0;
  if (topic) return data.subjects[subject][topic]?.length ?? 0;
  return Object.values(data.subjects[subject]).reduce((n, arr) => n + arr.length, 0);
}

// ── ID generator ──────────────────────────────────────────────────────────────
export function generateId(): string {
  return `q-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}
