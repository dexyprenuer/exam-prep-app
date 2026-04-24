"use client";

import { useState, useEffect, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { QA } from "@/lib/types";
import { getQuestions, saveQuestions, generateId } from "@/lib/storage";
import QuestionCard from "@/components/QuestionCard";
import AddQuestionForm from "@/components/AddQuestionForm";
import SearchBar from "@/components/SearchBar";

export default function TopicPage() {
  const params = useParams();
  const router = useRouter();
  const subject = decodeURIComponent(params.subject as string);
  const topic = decodeURIComponent(params.topic as string);

  const [questions, setQuestions] = useState<QA[]>([]);
  const [search, setSearch] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setQuestions(getQuestions(subject, topic));
    setMounted(true);
  }, [subject, topic]);

  // Persist whenever questions change (after mount)
  useEffect(() => {
    if (mounted) saveQuestions(subject, topic, questions);
  }, [questions, mounted, subject, topic]);

  const handleAdd = (q: string, a: string) => {
    const newQ: QA = { id: generateId(), question: q, answer: a, createdAt: Date.now() };
    setQuestions((prev) => [newQ, ...prev]);
  };

  const handleDelete = (id: string) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  const filtered = useMemo(() => {
    if (!search.trim()) return questions;
    const lower = search.toLowerCase();
    return questions.filter(
      (q) => q.question.toLowerCase().includes(lower) || q.answer.toLowerCase().includes(lower)
    );
  }, [questions, search]);

  if (!mounted) return null;

  return (
    <main className="relative min-h-screen px-4 py-10 overflow-x-hidden">
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-warm-400/8 blur-3xl" />
        <div className="absolute top-1/3 -left-40 w-80 h-80 rounded-full bg-cream-300/60 blur-3xl" />
        <div className="absolute bottom-20 right-10 w-64 h-64 rounded-full bg-warm-400/6 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-[600px] mx-auto space-y-5">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-3"
        >
          {/* Breadcrumb back */}
          <button
            onClick={() => router.back()}
            className="flex items-center gap-1.5 text-[13px] text-warm-500 font-medium font-body hover:text-warm-600 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            {subject}
          </button>

          <div>
            <div className="flex items-baseline gap-2">
              <h1
                className="text-[28px] font-semibold leading-tight tracking-tight text-ink-900"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {topic}
              </h1>
            </div>
            <p className="text-[13px] text-ink-400 font-body mt-0.5">
              {questions.length} card{questions.length !== 1 ? "s" : ""} · tap to reveal answers
            </p>
          </div>
        </motion.header>

        {/* Search — only show when there are enough cards */}
        {questions.length > 4 && (
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
            <SearchBar
              value={search}
              onChange={setSearch}
              total={questions.length}
              filtered={filtered.length}
            />
          </motion.div>
        )}

        {/* Add form */}
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}>
          <AddQuestionForm onAdd={handleAdd} />
        </motion.div>

        {/* Divider */}
        {filtered.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.16 }}
            className="flex items-center gap-3"
          >
            <div className="flex-1 h-px bg-cream-300/60" />
            <span className="text-[10px] uppercase tracking-widest text-ink-300 font-body">
              {search ? `${filtered.length} found` : "All Cards"}
            </span>
            <div className="flex-1 h-px bg-cream-300/60" />
          </motion.div>
        )}

        {/* Cards */}
        <AnimatePresence mode="popLayout">
          {filtered.length > 0 ? (
            <motion.div className="space-y-3" layout>
              {filtered.map((q, i) => (
                <QuestionCard key={q.id} question={q} index={i} onDelete={handleDelete} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="glass-card rounded-3xl px-6 py-12 text-center"
            >
              {search ? (
                <>
                  <p className="text-3xl mb-3">🔍</p>
                  <p className="text-[15px] font-medium text-ink-700 font-body mb-1">No matches</p>
                  <p className="text-[13px] text-ink-400 font-body">Try a different search term</p>
                </>
              ) : (
                <>
                  <p className="text-3xl mb-3">✨</p>
                  <p className="text-[15px] font-medium text-ink-700 font-body mb-1">
                    No cards yet in {topic}
                  </p>
                  <p className="text-[13px] text-ink-400 font-body">
                    Use the form above to add your first Q&A
                  </p>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="pt-2 pb-2 text-center"
        >
          <p className="text-[11px] text-ink-300 font-body">
            {subject} · {topic} · saved locally
          </p>
        </motion.footer>
      </div>
    </main>
  );
}
