# PraxiaOne Design System

## Overview

The PraxiaOne Design System provides a standardized, premium UI framework for developing the AI-driven wellness platform. It features three beautiful themes, glassmorphic components, and a comprehensive set of design tokens.

## 🎨 Three Themes

### 1. **Classic** (Default)
- Clean, professional light theme
- Primary colors: Blue (#0ea5e9), Teal (#14b8a6), Green (#22c55e)
- Best for: Daytime use, professional settings

### 2. **Midnight**
- Sophisticated dark theme
- Primary colors: Bright Blue (#38bdf8), Teal (#2dd4bf), Green (#22c55e)
- Best for: Evening use, reduced eye strain

### 3. **Aurora**
- Calming wellness theme
- Primary colors: Cyan (#06b6d4), Green (#22c55e), Deep Green (#16a34a)
- Best for: Wellness/health-focused interfaces

## 🚀 Quick Start

### 1. Theme Setup (Already Done)

The design system is already integrated into your app via `app/layout.tsx`:

```tsx
import "../styles/global.css";
import { ThemeInitializer } from "@/components/ThemeInitializer";
```

### 2. Using the Theme Switcher

```tsx
import { ThemeSwitcher } from "@/components/ThemeSwitcher";

// In your component
<ThemeSwitcher />
```

### 3. Programmatic Theme Control

```tsx
import { setTheme, getTheme, cycleTheme } from "@/lib/theme";

// Set a specific theme
setTheme("midnight");

// Get current theme
const current = getTheme(); // "classic" | "midnight" | "aurora"

// Cycle through themes
cycleTheme();
```

## 📦 Component Classes

### Layout

```html
<!-- App container with sidebar -->
<div class="px-app">
  <aside class="px-sidebar">...</aside>
  <main class="px-main">
    <header class="px-topnav">...</header>
    <div class="px-content">...</div>
  </main>
</div>

<!-- Container with max-width -->
<div class="px-container">...</div>
```

### Glass Cards

```html
<!-- Standard glass card -->
<div class="px-card" style="padding: var(--s-6)">
  Content here
</div>

<!-- Stronger (less transparent) card -->
<div class="px-card px-card--strong">
  Important content
</div>

<!-- AI processing state (with pulse animation) -->
<div class="px-card ai-processing">
  AI is thinking...
</div>
```

### Typography

```html
<h1 class="h1">Main Heading</h1>
<h2 class="h2">Section Heading</h2>
<h3 class="h3">Subsection Heading</h3>
<p class="p">Body paragraph text</p>
<p class="small">Small secondary text</p>
```

### Buttons

```html
<!-- Primary action button -->
<button class="px-btn px-btn--primary">
  <span>✨</span>
  <span>Get Started</span>
</button>

<!-- Secondary button -->
<button class="px-btn px-btn--secondary">
  View Details
</button>

<!-- Ghost/minimal button -->
<button class="px-btn px-btn--ghost">
  Cancel
</button>
```

### Form Elements

```html
<div class="px-field">
  <label class="px-label">Email Address</label>
  <input type="email" class="px-input" placeholder="your@email.com" />
</div>

<div class="px-field">
  <label class="px-label">Notes</label>
  <textarea class="px-textarea" rows="4"></textarea>
</div>
```

### Badges & Status

```html
<!-- Standard badge -->
<div class="px-badge">
  <span>Label</span>
</div>

<!-- Status indicator badge -->
<div class="px-badge">
  <span class="status-indicator status-indicator--success"></span>
  <span>Normal</span>
</div>

<!-- Trust/security badge -->
<div class="trust-badge">
  <span>🔒</span>
  <span>HIPAA Compliant</span>
</div>
```

Status indicator variants:
- `status-indicator--success` (green)
- `status-indicator--warning` (orange)
- `status-indicator--error` (red)
- `status-indicator--info` (blue)

### Navigation

```html
<nav class="px-nav">
  <a href="/dashboard" aria-current="page">
    <span>🏠</span>
    <span>Dashboard</span>
  </a>
  <a href="/vitals">
    <span>📊</span>
    <span>Vital Trends</span>
  </a>
</nav>
```

### Loading States

```html
<!-- Skeleton loader -->
<div class="skeleton" style="height: 60px"></div>
```

### Dividers

```html
<div class="px-divider"></div>
```

## 🎯 CSS Variables (Design Tokens)

### Spacing
Use the 8px grid system:
```css
--s-0: 0px
--s-1: 4px
--s-2: 8px
--s-3: 12px
--s-4: 16px
--s-5: 20px
--s-6: 24px
--s-8: 32px
--s-10: 40px
--s-12: 48px
```

### Border Radius
```css
--r-sm: 10px
--r-md: 14px
--r-lg: 18px
--r-xl: 24px
```

### Colors (Theme-aware)
```css
--bg: Background gradient
--surface: Glass surface
--panel: Solid panel
--text: Primary text
--muted: Secondary text
--primary: Primary brand color
--accent: CTA/accent color
--border: Border color
--card: Card background
```

### Typography
```css
--text-xs: 12px
--text-sm: 14px
--text-md: 16px
--text-lg: 18px
--text-xl: 22px
--text-2xl: 28px
--text-3xl: 36px
```

### Shadows
```css
--shadow-sm: Small shadow
--shadow-md: Medium shadow
--shadow-lg: Large shadow
```

## 💡 Usage Examples

### Creating a Health Card

```tsx
<div className="px-card" style={{ padding: "var(--s-6)" }}>
  <div style={{ display: "flex", alignItems: "center", gap: "var(--s-3)", marginBottom: "var(--s-4)" }}>
    <span style={{ fontSize: "24px" }}>❤️</span>
    <h3 className="h3">Heart Rate</h3>
    <div className="px-badge">
      <span className="status-indicator status-indicator--success"></span>
      <span>Normal</span>
    </div>
  </div>
  <p className="h1">72 <span className="small">bpm</span></p>
  <p className="p" style={{ marginTop: "var(--s-2)" }}>Last updated 5 minutes ago</p>
</div>
```

### AI Processing Card

```tsx
<div className="px-card ai-processing" style={{ padding: "var(--s-6)" }}>
  <h3 className="h3">Analyzing Your Health Data</h3>
  <p className="p" style={{ marginTop: "var(--s-3)" }}>
    Our AI is processing your latest vital signs...
  </p>
  <div className="skeleton" style={{ height: "100px", marginTop: "var(--s-4)" }}></div>
</div>
```

### Form with Validation

```tsx
<form>
  <div className="px-field">
    <label className="px-label">Blood Pressure</label>
    <input 
      type="text" 
      className="px-input" 
      placeholder="120/80"
      style={{ borderColor: "var(--accent)" }} // Custom focus state
    />
  </div>
  
  <button type="submit" className="px-btn px-btn--primary" style={{ marginTop: "var(--s-4)" }}>
    <span>💾</span>
    <span>Save Reading</span>
  </button>
</form>
```

## 🎭 Material UI Integration

If using Material UI components, map the design tokens:

```tsx
import { createTheme } from '@mui/material/styles';

const muiTheme = createTheme({
  palette: {
    primary: {
      main: 'var(--primary)',
    },
    secondary: {
      main: 'var(--accent)',
    },
    background: {
      default: 'var(--bg)',
      paper: 'var(--panel)',
    },
    text: {
      primary: 'var(--text)',
      secondary: 'var(--muted)',
    },
  },
  shape: {
    borderRadius: 14, // var(--r-md)
  },
  typography: {
    fontFamily: 'var(--font-sans)',
  },
});
```

## 📱 Responsive Design

The design system is mobile-responsive:
- Sidebar collapses on tablets/mobile (< 1024px)
- Padding reduces on mobile (< 768px)
- Cards stack vertically on smaller screens

## 🔍 View the Design System

Visit `/design-system` in your app to see all components in action with live theme switching!

## 🎨 Best Practices

1. **Always use design tokens** (CSS variables) instead of hard-coded values
2. **Use the spacing scale** (--s-*) for consistent margins and padding
3. **Leverage glassmorphism** for modern, premium feel
4. **Add trust badges** for health/security features
5. **Use status indicators** for data validation states
6. **Animate AI states** with the `ai-processing` class
7. **Test all three themes** to ensure your UI works in each

## 🚨 Health AI Specific

For health data visualization:
- Use **trust badges** to show HIPAA compliance
- Use **status indicators** for vital sign ranges
- Use **skeleton loaders** while fetching health data
- Use **AI processing animation** for ML predictions
- Keep typography high-contrast for accessibility

---

**Built with care for PraxiaOne** 💚
