"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

interface TopicCardProps {
  subject: string;
  topic: string;
  count: number;
  index: number;
}

const TOPIC_EMOJI: Record<string, string> = {
  Poems: "🎭",
  Stories: "📜",
  Dialogue: "💬",
  "Table Matching": "🔗",
  Rearrangement: "🔀",
  MCQs: "✅",
  All: "📋",
};

export default function TopicCard({ subject, topic, count, index }: TopicCardProps) {
  const router = useRouter();
  const emoji = TOPIC_EMOJI[topic] ?? "📝";
  const isEmpty = count === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.055, duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] }}
      layout
    >
      <button
        onClick={() =>
          router.push(
            `/subject/${encodeURIComponent(subject)}/${encodeURIComponent(topic)}`
          )
        }
        className="glass-card glass-card-hover w-full rounded-2xl text-left"
      >
        <div className="flex items-center gap-3 px-4 py-4">
          {/* Emoji chip */}
          <span className="text-xl w-8 text-center flex-shrink-0">{emoji}</span>

          <span className="flex-1 text-[15px] font-medium text-ink-900 font-body">
            {topic}
          </span>

          {/* Count badge */}
          <span
            className={`text-[12px] font-semibold px-2.5 py-0.5 rounded-full font-body ${
              isEmpty
                ? "bg-cream-200 text-ink-300"
                : "bg-warm-400/15 text-warm-500"
            }`}
          >
            {count}
          </span>

          <svg
            className="w-4 h-4 text-ink-300 flex-shrink-0"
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
