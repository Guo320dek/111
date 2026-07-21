### Task 1: Project Scaffolding

**Files:**
- Create: `package.json`, `tsconfig.json`, `tsconfig.app.json`, `vite.config.ts`, `index.html`, `src/main.tsx`, `src/index.css`

**Produces:**
- Runnable Vite + React + TypeScript dev server
- Framer Motion installed
- Clean project structure

- [ ] **Step 1: Initialize Vite project**

Run:
```bash
cd C:\Users\32774\what-to-eat-tomorrow
npm create vite@latest . -- --template react-ts
```

- [ ] **Step 2: Install dependencies**

Run:
```bash
npm install framer-motion
```

- [ ] **Step 3: Clean boilerplate**

Delete `src/App.css` default content, `src/assets/`. Modify `index.html`:

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>明天吃什么 🥢</title>
    <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🥢</text></svg>" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 4: Verify**

Run: `npm run dev`
Expected: Vite dev server starts, browser shows blank page with correct title.
