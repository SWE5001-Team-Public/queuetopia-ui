# Queuetopia UI

Queuetopia UI is a **React 19 + TypeScript** project built with **Vite**, **Tailwind CSS**, and **DaisyUI**. It includes a development environment with **ESLint, Prettier, Husky, and lint-staged** for code quality and formatting.

Live URL: https://queuetopia-ui.vercel.app/

---

## 📖 Table of Contents

- [🚀 Features](#-features)
- [📦 Installation](#-installation)
  - [1️⃣ Clone the Repository](#1️⃣-clone-the-repository)
  - [2️⃣ Install Dependencies](#2️⃣-install-dependencies)
  - [3️⃣ Start the Development Server](#3️⃣-start-the-development-server)
- [🔨 Available Scripts](#-available-scripts)
  - [🚀 Start Development Server](#-start-development-server)
  - [📦 Build for Production](#-build-for-production)
  - [🔍 Lint the Code](#-lint-the-code)
  - [🛠 Fix Linting Issues](#-fix-linting-issues)
  - [✨ Format Code with Prettier](#-format-code-with-prettier)
  - [🔬 Preview Production Build](#-preview-production-build)
- [🛠 Pre-commit Hooks](#-pre-commit-hooks)
- [🖌 Styling with Tailwind CSS & DaisyUI](#-styling-with-tailwind-css--daisyui)
  - [🛠 Customize Tailwind Configuration](#-customize-tailwind-configuration)
- [🤝 Contributing](#-contributing)

---

## 🚀 Features

- **React 19 + TypeScript**
- **Vite** for fast development and optimized builds
- **Tailwind CSS** with **DaisyUI** for styling
- **ESLint & Prettier** for linting and formatting
- **Husky & lint-staged** for pre-commit checks
- **PostCSS & Autoprefixer** for CSS processing

---

## 📦 Installation

### 1️⃣ Clone the Repository

```sh
git clone https://github.com/SWE5001-Team-Public/queuetopia-ui.git
cd queuetopia-ui
```

### 2️⃣ Install Dependencies

```sh
npm install
```

### 3️⃣ Start the Development Server

```sh
npm run dev
```

This will launch the project in development mode. Open **http://localhost:5173/** to view it.

---

## 🔨 Available Scripts

### 🚀 Start Development Server

```sh
npm run dev
```

Runs the app in development mode.

### 📦 Build for Production

```sh
npm run build
```

Compiles the project for production.

### 🔍 Lint the Code

```sh
npm run lint
```

Checks the project for linting errors.

### 🛠 Fix Linting Issues

```sh
npm run lint:fix
```

Automatically fixes linting errors.

### ✨ Format Code with Prettier

```sh
npm run prettier:fix
```

Formats the entire codebase.

### 🔬 Preview Production Build

```sh
npm run preview
```

Previews the built project.

---

## 🛠 Pre-commit Hooks

This project uses **Husky + lint-staged** to ensure code quality before committing.

- **On commit:** Lint and format only staged files automatically.
- **Lint-staged Configuration:**
  ```json
  "lint-staged": {
    "*.{ts,tsx,js,jsx}": "eslint --fix --cache",
    "*.{css,scss,md}": "prettier --write"
  }
  ```

---

## 🖌 Styling with Tailwind CSS & DaisyUI

This project uses **Tailwind CSS** with **DaisyUI** for styling components.

### 🛠 Customize Tailwind Configuration

Modify **`tailwind.config.js`** to customize TailwindCSS.

---

## 🤝 Contributing

1. **Create a new branch**
2. **Make your changes**
3. **Run lint & format**
   ```sh
   npm run lint:fix
   npm run prettier:fix
   ```
4. **Commit & push your changes**
5. **Create a pull request**
