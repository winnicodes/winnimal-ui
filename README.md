<div align="center">

# 🎨 winnimal-ui

**A minimal, opinionated CSS design system.**  
One import — consistent buttons, inputs, cards, badges, tables and more.  
Works with any framework or plain HTML.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![CSS](https://img.shields.io/badge/CSS-pure-1572B6?logo=css3&logoColor=white)](packages/theme)
[![Framework agnostic](https://img.shields.io/badge/framework-agnostic-brightgreen)](#usage)
[![Dark mode](https://img.shields.io/badge/dark%20mode-included-8b5cf6)](#dark-mode)
[![jsDelivr](https://img.shields.io/badge/CDN-jsDelivr-f47f24?logo=jsdelivr&logoColor=white)](https://www.jsdelivr.com)

</div>

---

## ✨ Features

| | |
|---|---|
| 🚀 **One import** | Drop in a single `<link>` or `import` — done |
| 🌙 **Dark mode** | Light & dark themes included, zero config |
| 🧩 **Composable** | Mix and match classes, no component lock-in |
| 🎛️ **Customisable** | CSS custom properties (`--wi-*`) for every value |
| 📦 **Selective** | Import only the parts you need |
| ⚡ **No JS** | Pure CSS — no runtime, no hydration overhead |

---

## 🚀 Quick start

### Option A — CDN (no install)

Drop this into your `<head>` and you're done:

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/gh/YOUR-USERNAME/winnimal-ui@main/packages/theme/index.css"
/>
```

> Replace `YOUR-USERNAME` with your GitHub username. jsDelivr serves the file directly from this repo — no build step, no account needed.

### Option B — JS/TS project (Vite, Next.js, etc.)

```bash
npm install github:YOUR-USERNAME/winnimal-ui
```

Then import once in your entry file:

```js
import '@winnimal-ui/theme/index.css'
```

---

## 📖 Usage

Add classes to any HTML element — no JavaScript, no components required.

### 🔘 Buttons

```html
<button class="btn btn-primary">Save</button>
<button class="btn btn-secondary">Cancel</button>
<button class="btn btn-ghost">More</button>
<button class="btn btn-danger">Delete</button>

<!-- Sizes -->
<button class="btn btn-sm btn-primary">Small</button>
<button class="btn btn-lg btn-primary">Large</button>
```

### 📝 Inputs & Selects

```html
<div class="field">
  <label class="label" for="name">Name</label>
  <input class="input" id="name" type="text" placeholder="John Doe" />
</div>

<div class="field">
  <label class="label" for="role">Role</label>
  <select class="select" id="role">
    <option>Admin</option>
    <option>Editor</option>
  </select>
</div>

<div class="field">
  <label class="label" for="bio">Bio</label>
  <textarea class="textarea" id="bio" rows="3"></textarea>
  <span class="hint">Max 500 characters.</span>
</div>
```

### 🃏 Cards

```html
<div class="card">
  <div class="card-header">
    <div class="card-title">Project Alpha</div>
    <span class="badge badge-success">Active</span>
  </div>
  <div class="card-description">Started 01.03.2025</div>
</div>

<!-- With shadow -->
<div class="card-elevated">...</div>

<!-- Stats -->
<div class="stat-tile">
  <div class="stat-label">Revenue</div>
  <div class="stat-value">€ 24k</div>
  <div class="stat-delta up">+12%</div>
</div>
```

### 🏷️ Badges

```html
<span class="badge badge-default">Default</span>
<span class="badge badge-success">Active</span>
<span class="badge badge-warning">Pending</span>
<span class="badge badge-danger">Error</span>
<span class="badge badge-info">Info</span>
<span class="badge badge-outline">Draft</span>
```

### 🔔 Alerts

```html
<div class="alert alert-info">ℹ️ This is an informational message.</div>
<div class="alert alert-success">✓ Changes saved successfully.</div>
<div class="alert alert-warning">⚠ This action cannot be undone.</div>
<div class="alert alert-danger">✕ An error occurred. Please try again.</div>
```

### 👤 Avatars

```html
<div class="avatar">AK</div>
<div class="avatar avatar-sm">BM</div>
<div class="avatar avatar-lg">CW</div>
```

### 📊 Progress bars

```html
<div class="progress">
  <div class="progress-bar" style="width: 68%"></div>
</div>

<div class="progress">
  <div class="progress-bar success" style="width: 100%"></div>
</div>

<div class="progress">
  <div class="progress-bar danger" style="width: 12%"></div>
</div>
```

### 📋 Tables

```html
<div class="table-wrapper">
  <table>
    <thead>
      <tr><th>Name</th><th>Role</th><th>Status</th></tr>
    </thead>
    <tbody>
      <tr>
        <td>Anna Kaufmann</td>
        <td>Admin</td>
        <td><span class="badge badge-success">Active</span></td>
      </tr>
    </tbody>
  </table>
</div>
```

### 💬 Tooltips

```html
<button class="btn btn-secondary" data-tooltip="Edit this entry">Edit</button>
```

---

## 🌙 Dark mode

Set `data-theme="ember-noir"` on the `<html>` element to switch to dark mode:

```html
<html data-theme="ember-noir">
```

Toggle it with a single line of JavaScript:

```js
document.documentElement.dataset.theme =
  document.documentElement.dataset.theme === 'ember-noir' ? '' : 'ember-noir'
```

---

## 🎛️ Design tokens

All values are CSS custom properties prefixed with `--wi-`. Override any of them in your own stylesheet to customise the look.

| Category | Example tokens |
|---|---|
| 📐 **Spacing** | `--wi-space-1` … `--wi-space-20` |
| 🔤 **Font sizes** | `--wi-font-size-xs` … `--wi-font-size-3xl` |
| **🅱️ Font weights** | `--wi-weight-regular` / `medium` / `semibold` / `bold` |
| 🎨 **Colors** | `--wi-brand`, `--wi-success`, `--wi-danger`, `--wi-warning`, `--wi-info` |
| 🔲 **Radii** | `--wi-radius-sm` … `--wi-radius-xl` |
| 🌫️ **Shadows** | `--wi-shadow-panel`, `--wi-shadow-raised` |
| 🎬 **Motion** | `--wi-duration-fast` / `base` / `slow`, `--wi-ease-standard` |

**Example override:**

```css
:root {
  --wi-brand: 99 102 241; /* indigo instead of the default */
}
```

---

## 📦 Selective imports

If you only need parts of the system:

```js
import '@winnimal-ui/theme/tokens.css'     // CSS variables only
import '@winnimal-ui/theme/base.css'       // reset + element defaults
import '@winnimal-ui/theme/components.css' // buttons, inputs, cards, badges, ...
import '@winnimal-ui/theme/treeview.css'   // tree navigation component
import '@winnimal-ui/theme/draglist.css'   // drag & drop list component
```

---

## 🗂️ Repo structure

```
winnimal-ui/
├── packages/
│   ├── theme/          ← CSS design system (publishable)
│   └── ui/             ← React components (TreeView, Sortable, CodeSnippet)
└── apps/
    └── style-guide/    ← Live documentation (Vite + React)
```

Run the style guide locally:

```bash
pnpm install
pnpm dev
```

---

## 📄 License

[MIT](LICENSE) — free to use in personal and commercial projects.
