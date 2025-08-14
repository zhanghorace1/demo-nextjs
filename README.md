# Minimal Next.js + TypeScript Demo

This is a beginner-friendly, production-quality Next.js project using TypeScript. It demonstrates the basics of file structure, routing, shared components, and a simple backend API with PostgreSQL.

## Project Structure

- `src/app/` — Main app folder. Each subfolder is a route (e.g., `about` for `/about`).
  - `layout.tsx` — Shared layout for all pages (includes the Navbar).
  - `page.tsx` — Home page (`/`).
  - `about/page.tsx` — About page (`/about`).
  - `globals.css` — Global styles.
  - `api/` — API routes (backend endpoints, e.g., `/api/names`).
- `src/components/` — Reusable React components (e.g., `Navbar`).
- `src/styles/` — CSS files for global and component-specific styles.
- `.vscode/tasks.json` — VS Code tasks for running and building the app.
- `.github/copilot-instructions.md` — Custom Copilot instructions for this workspace.

## How to Run

1. **Install dependencies (if not already):**
   ```bash
   npm install
   ```
2. **Set up your PostgreSQL database:**
   - Make sure PostgreSQL is running locally (default port: 5432).
   - Create a database (e.g., `nextjsdemo`).
   - Set your connection string in the `.env` file:
     ```
     DATABASE_URL="postgresql://postgres:<your_password>@localhost:5432/nextjsdemo"
     ```
3. **Run Prisma migrations:**
   ```bash
   npx prisma migrate dev --name init
   ```
4. **Start the development server (serves both frontend and backend):**
   ```bash
   npm run dev
   ```
5. **Open [http://localhost:3000](http://localhost:3000) in your browser.**

## Features
- Home page at `/` displays a form to submit first and last names (saved to the database)
- About page at `/about` with a simple heading
- Shared layout with a navigation bar
- Idiomatic, well-commented, beginner-friendly code

---

For more details, see comments in each folder and file.
