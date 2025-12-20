# Code Sanitiser 🧹

**Stop manually deleting comments. Start coding.**

Code Sanitiser is a no-nonsense VS Code extension that strips comments (`//`, `/* */`), removes dead code, vacuums up empty lines, and formats your document—all in a single click.

Perfect for cleaning up tutorial code, sanitizing copy-pasted StackOverflow snippets, or preparing legacy files for production.

---

## ✨ Features

### 🎯 Smart Selection (The Sniper)

* **Select a block of code:** The extension sanitizes **only** what you highlighted.
* **Select nothing:** The extension sanitizes the **entire file**.

### 🛡️ Safety First

* **URL Protection:** Intelligent regex ensures that `http://` links and strings inside quotes (`"`, `'`, `` ` ``) are **never** touched.
* **Vacuum Logic:** Automatically removes the "ghost lines" (empty whitespace) left behind after deleting comments.

### 🎨 Auto-Formatting

* Runs your native VS Code formatter (Prettier, ESLint, etc.) immediately after cleaning.
* Snap your indentation and spacing back to perfection instantly.

---

## 🚀 Usage

### The One Command to Rule Them All

Press **`Ctrl + Alt + S`** (Windows/Linux) or **`Cmd + Alt + S`** (Mac).

Alternatively:

1. Open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`).
2. Type **`Sanitize Code`**.
3. Hit Enter.

---

## 📦 Supported Languages

Currently optimized for C-style comment syntax:

* ✅ **JavaScript** (`.js`, `.mjs`, `.cjs`)
* ✅ **TypeScript** (`.ts`)
* ✅ **React** (`.jsx`, `.tsx`)
*(Python support is coming in v1.1! 🐍)*

---

## ⚙️ Extension Settings

This extension works out of the box. No configuration required.
It relies on your existing `editor.formatOnSave` or default formatter settings to handle the final polish.

---

## 📝 Release Notes

### 1.0.0

* Initial release.
* Added Smart Selection (Sanitize specific blocks).
* Added "Vacuum" logic to remove empty lines.
* Added URL/String protection.

---

## ⚖️ License

[MIT](LICENSE.txt) © 2025 Code Sanitiser
