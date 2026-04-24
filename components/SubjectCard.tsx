"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

interface SubjectCardProps {
  name: string;
  totalCards: number;
  index: number;
  emoji?: string;
}

const SUBJECT_META: Record<string, { emoji: string; color: string }> = {
  "English 1st": { emoji: "📖", color: "from-amber-50 to-orange-50" },
  "English 2nd": { emoji: "✍️", color: "from-sky-50 to-indigo-50" },
  General: { emoji: "📋", color: "from-cream-100 to-cream-200" },
};

export default function SubjectCard({ name, totalCards, index }: SubjectCardProps) {
  const router = useRouter();
  const meta = SUBJECT_META[name] ?? { emoji: "📚", color: "from-cream-100 to-cream-200" };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8, scale: 0.97 }}
      transition={{ delay: index * 0.07, duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      layout
    >
      <button
        onClick={() => router.push(`/subject/${encodeURIComponent(name)}`)}
        className="glass-card glass-card-hover w-full rounded-3xl overflow-hidden text-left"
      >
        <div className={`bg-gradient-to-br ${meta.color} px-5 py-5 flex items-center gap-4`}>
          {/* Icon bubble */}
          <div className="w-12 h-12 rounded-2xl bg-white/70 backdrop-blur-sm flex items-center justify-center text-2xl shadow-sm flex-shrink-0">
            {meta.emoji}
          </div>

          <div className="flex-1 min-w-0">
            <h2 className="text-[17px] font-semibold text-ink-900 font-body leading-tight truncate">
              {name}
            </h2>
            <p className="text-[12px] text-ink-400 font-body mt-0.5">
              {totalCards} card{totalCards !== 1 ? "s" : ""} total
            </p>
          </div>

          {/* Chevron */}
          <svg
            className="w-5 h-5 text-ink-300 flex-shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </div>
      </button>
    </motion.div>
  );
}
