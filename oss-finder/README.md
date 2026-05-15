# OSS Finder 🚀

OSS Finder is a modern React web application designed to help developers find their next open-source contribution. It queries the GitHub GraphQL API to find issues labeled `good first issue` or `help wanted`, filtered by language and sorted by repository stars.

## ✨ Features

- **Language Filtering**: Find issues in your favorite programming language (JS, TS, Python, Go, Rust, etc.).
- **Skill Level Triage**: Toggle between "Beginner" (includes `good first issue`) and "Intermediate" (`help wanted`).
- **Star Ranking**: Automatically sorts repositories by star count to surface the most impactful projects.
- **Premium UI**: Dark-themed, glassmorphic design with smooth transitions and responsive layout.
- **GraphQL Powered**: Efficient data fetching using GitHub's modern GraphQL API.

## 🛠️ Tech Stack

- **React + TypeScript** (Vite)
- **Vanilla CSS** (Custom Design System)
- **Lucide React** (Icons)
- **GitHub GraphQL API**

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- A GitHub Personal Access Token ([Generate one here](https://github.com/settings/tokens))

### Installation

1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd oss-finder
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Add your GitHub Personal Access Token to `VITE_GITHUB_TOKEN`

4. Run the development server:
   ```bash
   npm run dev
   ```

## 📦 Deployment

This project is configured for easy deployment on **Vercel**.

1. Push your code to GitHub.
2. Connect your repository to Vercel.
3. Add `VITE_GITHUB_TOKEN` to your Vercel project environment variables.
4. Deploy!

## 📄 License

MIT
