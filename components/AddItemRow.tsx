"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface AddItemRowProps {
  label: string;        // e.g. "Add subject" / "Add topic"
  placeholder: string;
  onAdd: (name: string) => void;
}

export default function AddItemRow({ label, placeholder, onAdd }: AddItemRowProps) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");

  const commit = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setValue("");
    setOpen(false);
  };

  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-white/20 transition-colors duration-200"
      >
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.22, ease: "easeInOut" }}
          className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-200 ${
            open ? "bg-warm-400 text-white" : "bg-cream-200 text-ink-500"
          }`}
        >
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </motion.div>
        <span className="text-[14px] font-medium text-ink-500 font-body">{label}</span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="row"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: { duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] },
              opacity: { duration: 0.2 },
            }}
            style={{ overflow: "hidden" }}
          >
            <div className="px-4 pb-4 flex gap-2">
              <input
                autoFocus
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") commit();
                  if (e.key === "Escape") { setOpen(false); setValue(""); }
                }}
                placeholder={placeholder}
                className="input-warm flex-1 rounded-xl bg-cream-100/80 border border-cream-300 px-3 py-2 text-[13px] text-ink-900 placeholder-ink-300 font-body transition-all duration-200 focus:bg-white/60 focus:border-warm-400/40"
              />
              <motion.button
                whileTap={{ scale: 0.92 }}
                onClick={commit}
                className="px-4 py-2 rounded-xl bg-warm-400 text-white text-[13px] font-semibold font-body hover:bg-warm-500 transition-colors"
              >
                Add
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
