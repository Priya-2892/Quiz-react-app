# 🎮 Quiz Game — React + Vite

A sleek, animated quiz app built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

## Features

- 🎨 Dark glassmorphism UI with animated gradient blobs
- ✨ Smooth page & question transitions with Framer Motion
- ⏱️ Animated countdown timer per question (30s)
- 📊 Detailed results page with expandable answer review
- 📱 Fully responsive (mobile-first)
- 🔀 Randomized answer options
- 🗂️ All original quiz categories, difficulties, and types

## Tech Stack

| Tool | Version |
|------|---------|
| React | 18 |
| Vite | 5 |
| Tailwind CSS | 3 |
| Framer Motion | 11 |
| React Router DOM | 6 |

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
├── components/
│   ├── Background.jsx     # Animated blob background
│   ├── QuestionCard.jsx   # Animated question card
│   ├── ResultPage.jsx     # Score + review screen
│   └── Timer.jsx          # Circular countdown timer
├── pages/
│   ├── HomePage.jsx       # Quiz configuration form
│   └── QuizPage.jsx       # Main quiz logic & layout
├── App.jsx                # Routes
├── main.jsx               # Entry point
└── index.css              # Tailwind + global styles
```

## API

Questions are fetched from [Open Trivia Database](https://opentdb.com/).
