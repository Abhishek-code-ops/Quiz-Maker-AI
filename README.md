# Quiz Maker AI

A full-stack **AI-Powered Quiz Generation & Assessment Platform** built with **Next.js, TypeScript, Tailwind CSS, Radix UI, Firebase, and Google Genkit**.

## Overview

Quiz Maker AI enables users to create, manage, and take interactive quizzes using both **AI-enhanced MCQ generation** (via Genkit + Google Gemini) and **rule-based MCQ generation** flows.

## Key Features

- **Dual MCQ Generation Engine:** Supports AI-enhanced question generation (`src/ai/flows/ai-enhanced-mcq-generation.ts`) and deterministic rule-based generation (`src/ai/flows/rule-based-mcq-generation.ts`).
- **Quiz Management & Runner:** Create quizzes (`/create`), browse quizzes (`/quizzes`), take timed/interactive quizzes (`/quiz/[id]`), and track user profiles (`/profile`).
- **Modern Accessible UI:** Built with Radix UI primitives, Tailwind CSS, and dark/light theme support.
- **Firebase Integration:** Configured for Firebase App Hosting (`apphosting.yaml`) and Firestore/Auth.

## Tech Stack

- **Framework:** Next.js (App Router + Turbopack), TypeScript
- **AI / LLM:** Google Genkit (`@genkit-ai/google-genai`, `@genkit-ai/next`)
- **UI:** Tailwind CSS, Radix UI, Lucide Icons
- **Backend / Hosting:** Firebase

## Installation & Usage

```bash
# 1. Clone the repository
git clone https://github.com/Abhishek-code-ops/Quiz-Maker-AI.git
cd Quiz-Maker-AI

# 2. Install dependencies
npm install

# 3. Start the Next.js development server (port 9002)
npm run dev

# 4. (Optional) Start Genkit AI flow inspector
npm run genkit:dev
```
