"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Question } from "@/lib/types";

interface QuestionCardProps {
  question: Question;
  index: number;
  onDelete: (id: string) => void;
}

export default function QuestionCard({ question, index, onDelete }: QuestionCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const deleteTimerRef = useRef<NodeJS.Timeout | null>(null);

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirmDelete) {
      onDelete(question.id);
    } else {
      setConfirmDelete(true);
      deleteTimerRef.current = setTimeout(() => setConfirmDelete(false), 2500);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8, scale: 0.97 }}
      transition={{ delay: index * 0.04, duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      layout
    >
      <div
        className={`glass-card glass-card-hover rounded-3xl overflow-hidden cursor-pointer select-none transition-all duration-300 ${
          isOpen ? "ring-1 ring-warm-400/20" : ""
        }`}
        onClick={() => setIsOpen((v) => !v)}
      >
        {/* Question Row */}
        <div className="flex items-start gap-3 px-5 py-4">
          {/* Number badge */}
          <span className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-cream-200 flex items-center justify-center text-[11px] font-semibold text-ink-500 font-body">
            {(index + 1).toString().padStart(2, "0")}
          </span>

          {/* Question text */}
          <p className="flex-1 text-[15px] leading-snug font-medium text-ink-900 font-body pr-2">
            {question.question}
          </p>

          <div className="flex-shrink-0 flex items-center gap-2">
            {/* Delete button */}
            <motion.button
              onClick={handleDelete}
              whileTap={{ scale: 0.88 }}
              className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 ${
                confirmDelete
                  ? "bg-red-100 text-red-500"
                  : "text-ink-300 hover:text-ink-500 hover:bg-cream-200"
              }`}
              title={confirmDelete ? "Tap again to confirm" : "Delete"}
            >
              {confirmDelete ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
                </svg>
              )}
            </motion.button>

            {/* Chevron */}
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="w-5 h-5 text-ink-400"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </motion.div>
          </div>
        </div>

        {/* Answer Panel */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="answer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                height: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] },
                opacity: { duration: 0.25, ease: "easeOut" },
              }}
              style={{ overflow: "hidden" }}
            >
              <motion.div
                initial={{ y: 6 }}
                animate={{ y: 0 }}
                exit={{ y: 4 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="px-5 pb-5"
              >
                {/* Divider */}
                <div className="w-full h-px bg-gradient-to-r from-transparent via-cream-300 to-transparent mb-4" />

                {/* Answer label */}
                <p className="text-[10px] uppercase tracking-widest text-warm-500 font-semibold font-body mb-2">
                  Answer
                </p>

                {/* Answer text */}
                <p className="text-[14px] leading-relaxed text-ink-700 font-body">
                  {question.answer}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
