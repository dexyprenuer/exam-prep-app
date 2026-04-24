"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { getTopics, getQuestionCount, addTopic } from "@/lib/storage";
import TopicCard from "@/components/TopicCard";
import AddItemRow from "@/components/AddItemRow";

export default function SubjectPage() {
  const params = useParams();
  const router = useRouter();
  const subject = decodeURIComponent(params.subject as string);

  const [topics, setTopics] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTopics(getTopics(subject));
    setMounted(true);
  }, [subject]);

  const handleAddTopic = (name: string) => {
    addTopic(subject, name);
    setTopics(getTopics(subject));
  };

  if (!mounted) return null;

  const totalCards = topics.reduce((n, t) => n + getQuestionCount(subject, t), 0);

  return (
    <main className="relative min-h-screen px-4 py-10 overflow-x-hidden">
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-warm-400/8 blur-3xl" />
        <div className="absolute bottom-20 -left-20 w-72 h-72 rounded-full bg-cream-300/50 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-[600px] mx-auto space-y-5">
        {/* Back + header */}
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-3"
        >
          <button
            onClick={() => router.back()}
            className="flex items-center gap-1.5 text-[13px] text-warm-500 font-medium font-body hover:text-warm-600 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            All Subjects
          </button>

          <div>
            <h1
              className="text-[28px] font-semibold leading-tight tracking-tight text-ink-900"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {subject}
            </h1>
            <p className="text-[13px] text-ink-400 font-body mt-0.5">
              {topics.length} topic{topics.length !== 1 ? "s" : ""} · {totalCards} card{totalCards !== 1 ? "s" : ""}
            </p>
          </div>
        </motion.header>

        {/* Section divider */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.08 }}
          className="flex items-center gap-3"
        >
          <div className="flex-1 h-px bg-cream-300/60" />
          <span className="text-[10px] uppercase tracking-widest text-ink-300 font-body">Topics</span>
          <div className="flex-1 h-px bg-cream-300/60" />
        </motion.div>

        {/* Topic list */}
        <div className="space-y-2.5">
          {topics.map((topic, i) => (
            <TopicCard
              key={topic}
              subject={subject}
              topic={topic}
              count={getQuestionCount(subject, topic)}
              index={i}
            />
          ))}
        </div>

        {/* Add topic */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 }}
        >
          <AddItemRow
            label="Add topic"
            placeholder="e.g. Grammar, Comprehension…"
            onAdd={handleAddTopic}
          />
        </motion.div>
      </div>
    </main>
  );
}
