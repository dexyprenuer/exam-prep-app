# StudyFlip — Exam Prep App

A minimal, iOS-inspired flashcard app for exam preparation. Built with Next.js 14, Tailwind CSS, Framer Motion, and TypeScript.

## ✨ Features

- 30 pre-loaded poem Q&A cards from your study material
- Click any card to reveal / hide its answer with smooth animation
- Add your own custom questions
- Delete cards (double-tap to confirm)
- Search / filter across all cards
- All data persisted to `localStorage` — no backend needed

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

That's it. The app runs immediately with no environment variables or database setup.

## 🏗️ Project Structure

```
exam-prep-app/
├── app/
│   ├── layout.tsx        # Root layout + metadata
│   ├── page.tsx          # Main page (state, filtering, list)
│   └── globals.css       # Tailwind base + glass card styles
├── components/
│   ├── QuestionCard.tsx  # Expandable card with Framer Motion
│   ├── AddQuestionForm.tsx # Collapsible add form
│   └── SearchBar.tsx     # Live search input
├── lib/
│   ├── types.ts          # Question interface
│   ├── storage.ts        # localStorage helpers + seeding
│   └── seedData.ts       # 30 poem Q&As pre-loaded
├── tailwind.config.ts    # Custom colors, fonts, shadows
└── package.json
```

## 🎨 Design System

| Token | Value |
|-------|-------|
| Base | `#F8F5F0` cream |
| Accent | `#C4956A` warm amber |
| Text | `#1C1917` ink |
| Card | Frosted glass (`backdrop-blur`) |
| Font | Playfair Display + DM Sans |

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `⌘ + Enter` | Save new question |
| `Escape` | Cancel / close form |

## 🔧 Resetting Data

To clear all cards and re-seed with the original 30 questions:

```js
// In browser console:
localStorage.removeItem('studyflip_seeded');
localStorage.removeItem('studyflip_questions');
location.reload();
```
