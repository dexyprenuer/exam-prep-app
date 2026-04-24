"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getSubjects, getQuestionCount, addSubject } from "@/lib/storage";
import SubjectCard from "@/components/SubjectCard";
import AddItemRow from "@/components/AddItemRow";

export default function HomePage() {
  const [subjects, setSubjects] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setSubjects(getSubjects());
    setMounted(true);
  }, []);

  const handleAddSubject = (name: string) => {
    addSubject(name);
    setSubjects(getSubjects());
  };

  if (!mounted) return null;

  return (
    <main className="relative min-h-screen px-4 py-10 overflow-x-hidden">
      {/* Background blobs */}
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-warm-400/8 blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-80 h-80 rounded-full bg-cream-300/60 blur-3xl" />
        <div className="absolute bottom-20 right-10 w-64 h-64 rounded-full bg-warm-400/6 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-[600px] mx-auto space-y-5">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="pb-2 space-y-1"
        >
          <div className="flex items-baseline gap-2">
            <h1
              className="text-[32px] font-semibold leading-none tracking-tight text-ink-900"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              StudyFlip
            </h1>
            <span className="text-[11px] font-semibold text-warm-500 tracking-widest font-body">
              EXAM PREP
            </span>
          </div>
          <p className="text-[13px] text-ink-400 font-body">
            {subjects.length} subject{subjects.length !== 1 ? "s" : ""} · Pick one to study
          </p>
        </motion.header>

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-3"
        >
          <div className="flex-1 h-px bg-cream-300/60" />
          <span className="text-[10px] uppercase tracking-widest text-ink-300 font-body">Subjects</span>
          <div className="flex-1 h-px bg-cream-300/60" />
        </motion.div>

        {/* Subject list */}
        <div className="space-y-3">
          {subjects.map((name, i) => (
            <SubjectCard
              key={name}
              name={name}
              totalCards={getQuestionCount(name)}
              index={i}
            />
          ))}
        </div>

        {/* Add subject */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <AddItemRow
            label="Add subject"
            placeholder="e.g. Math, Physics…"
            onAdd={handleAddSubject}
          />
        </motion.div>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="pt-2 pb-2 text-center"
        >
          <p className="text-[11px] text-ink-300 font-body">
            Saved locally · No account needed
          </p>
        </motion.footer>
      </div>
    </main>
  );
}
