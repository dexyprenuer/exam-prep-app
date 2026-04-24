"use client";

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  total: number;
  filtered: number;
}

export default function SearchBar({ value, onChange, total, filtered }: SearchBarProps) {
  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#A8A29E" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search questions..."
        className="input-warm w-full glass-card rounded-2xl pl-10 pr-12 py-3 text-[14px] text-ink-900 placeholder-ink-300 font-body transition-all duration-200 focus:bg-white/60 border-0"
      />

      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute inset-y-0 right-3 flex items-center px-1 text-ink-300 hover:text-ink-500 transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}

      {value && filtered !== total && (
        <div className="absolute -bottom-6 right-0 text-[11px] text-ink-300 font-body">
          {filtered} of {total} shown
        </div>
      )}
    </div>
  );
}
