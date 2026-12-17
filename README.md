# Runbranch Demo React App

A lightweight React + Vite Pomodoro Focus Timer built to test **Runbranch** end-to-end: browse code inline, run AI tasks on a safe working branch, review diffs, push to GitHub, and preview live on mobile.

## Run Locally (Mac + iPhone Live Preview)

```bash
npm install
npm run dev
```

Vite runs with `--host`, printing both a **Local** URL and a **Network** URL on port `5173`. Paste the printed **Network** URL into Runbranch's **Preview** tab on your iPhone (same Wi-Fi) to preview changes live.

## Build for Production

```bash
npm run build
```

## Push to Its Own GitHub Repository

Create an empty repo on GitHub named `runbranch-demo-react`, then run:

```bash
cd runbranch-demo-react
git init
git add .
git commit -m "feat: initial Runbranch React demo"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```
