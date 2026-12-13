# ReVita UI

Interactive ecological education web platform built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**. The application helps children and students learn waste sorting and environmental protection through interactive quests, progress tracking, and an AI-assisted waste classification backend.

- **Live Deployment (Vercel):** https://revita-ui-wd.vercel.app/
- **Source Code (GitHub):** https://github.com/sp3ctrxm/ReVita-UI

---

## Features

- **Interactive Eco-Quests:** Browse and filter ecological tasks by category and difficulty level.
- **Progress & Points Tracker:** Real-time interactive score calculation and completion status updates.
- **Responsive Multi-Device Layout:** Adaptive grid system optimized for mobile (`360px`), tablet (`768px`), and desktop (`1280px`) viewports without horizontal overflow.
- **Accessible UI Architecture:** Semantic HTML landmarks, descriptive `alt` attributes for media, and explicit `<label>` bindings for interactive inputs.
- **External API Integration:** Connected to a FastAPI/PyTorch backend deployed on Oracle Cloud for waste recognition and user progress workflows.

---

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Backend API:** FastAPI + PyTorch / ONNX (hosted on Oracle Cloud)
- **Deployment:** Vercel (CI/CD via GitHub)

---

## Project Structure

```text
revita-ui/
|_ app/                # Next.js App Router pages, layouts, and global styles
|_ components/         # Reusable typed UI components (Header, QuestCard, FilterBar, Modal, Footer)
|_ public/             # Static assets and media
|_ .gitignore          # Ignored files (node_modules, .next, .env*)
|_ next.config.js      # Next.js configuration
|_ package.json        # Project dependencies and scripts
|_ tailwind.config.ts  # Tailwind CSS configuration
\_ tsconfig.json       # TypeScript configuration

---

## Getting Started (Local Setup)

1. **Clone the repository:**
   `git clone https://github.com/sp3ctrxm/ReVita-UI.git && cd ReVita-UI`
2. **Install dependencies:**
   `npm install`
3. **Run the development server:**
   `npm run dev` (open `http://localhost:3000` in your browser)
4. **Build for production:**
   `npm run build`

---

## Author & Links

- **Author:** Ilya Shulga
- **Course:** Introduction to Web Design
- **Live Demo:** https://revita-ui-wd.vercel.app/
- **GitHub Repository:** https://github.com/sp3ctrxm/ReVita-UI