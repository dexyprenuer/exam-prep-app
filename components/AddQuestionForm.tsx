"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface AddQuestionFormProps {
  onAdd: (question: string, answer: string) => void;
}

export default function AddQuestionForm({ onAdd }: AddQuestionFormProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [shake, setShake] = useState(false);

  const handleSubmit = () => {
    if (!question.trim() || !answer.trim()) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }
    onAdd(question.trim(), answer.trim());
    setQuestion("");
    setAnswer("");
    setIsExpanded(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && e.metaKey) handleSubmit();
    if (e.key === "Escape") {
      setIsExpanded(false);
      setQuestion("");
      setAnswer("");
    }
  };

  return (
    <motion.div
      animate={shake ? { x: [-6, 6, -4, 4, -2, 2, 0] } : { x: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div
        className={`glass-card rounded-3xl overflow-hidden transition-all duration-300 ${
          isExpanded ? "ring-1 ring-warm-400/30" : ""
        }`}
      >
        {/* Toggle Header */}
        <button
          onClick={() => setIsExpanded((v) => !v)}
          className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-white/20 transition-colors duration-200"
        >
          {/* Plus icon */}
          <motion.div
            animate={{ rotate: isExpanded ? 45 : 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-200 ${
              isExpanded
                ? "bg-warm-400 text-white"
                : "bg-cream-200 text-ink-500"
            }`}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </motion.div>

          <span className="text-[15px] font-medium text-ink-700 font-body">
            {isExpanded ? "New question" : "Add a question"}
          </span>

          {!isExpanded && (
            <span className="ml-auto text-[11px] text-ink-300 font-body">tap to expand</span>
          )}
        </button>

        {/* Form Body */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              key="form"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                height: { duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] },
                opacity: { duration: 0.2, ease: "easeOut" },
              }}
              style={{ overflow: "hidden" }}
            >
              <motion.div
                initial={{ y: 8 }}
                animate={{ y: 0 }}
                exit={{ y: 4 }}
                transition={{ duration: 0.25 }}
                className="px-5 pb-5 space-y-3"
                onKeyDown={handleKeyDown}
              >
                {/* Divider */}
                <div className="w-full h-px bg-gradient-to-r from-transparent via-cream-300 to-transparent mb-1" />

                {/* Question input */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest text-warm-500 font-semibold font-body">
                    Question
                  </label>
                  <textarea
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="e.g. What is the main theme of 'O Me! O Life!'?"
                    rows={2}
                    autoFocus
                    className="input-warm w-full resize-none rounded-2xl bg-cream-100/80 border border-cream-300 px-4 py-3 text-[14px] text-ink-900 placeholder-ink-300 font-body transition-all duration-200 focus:bg-white/60 focus:border-warm-400/40"
                  />
                </div>

                {/* Answer input */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest text-warm-500 font-semibold font-body">
                    Answer
                  </label>
                  <textarea
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder="Type the answer here..."
                    rows={3}
                    className="input-warm w-full resize-none rounded-2xl bg-cream-100/80 border border-cream-300 px-4 py-3 text-[14px] text-ink-900 placeholder-ink-300 font-body transition-all duration-200 focus:bg-white/60 focus:border-warm-400/40"
                  />
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-ink-300 font-body">
                    ⌘ + Enter to save
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setIsExpanded(false);
                        setQuestion("");
                        setAnswer("");
                      }}
                      className="px-4 py-2 rounded-full text-[13px] font-medium text-ink-500 hover:bg-cream-200 transition-all duration-200 font-body"
                    >
                      Cancel
                    </button>
                    <motion.button
                      onClick={handleSubmit}
                      whileTap={{ scale: 0.94 }}
                      whileHover={{ scale: 1.02 }}
                      className="px-5 py-2 rounded-full bg-warm-400 text-white text-[13px] font-semibold shadow-sm hover:bg-warm-500 transition-colors duration-200 font-body"
                    >
                      Add card
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
