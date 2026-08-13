# PraxiaOne CSS Quick Reference

## 🎨 Switching Themes

```tsx
// In a React component
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
<ThemeSwitcher />

// Programmatically
import { setTheme, getTheme, cycleTheme } from "@/lib/theme";
setTheme("midnight");        // Set specific theme
const current = getTheme();  // Get current theme
cycleTheme();                // Cycle to next theme
```

## 📏 Spacing (Use var(--s-*))

```css
--s-1: 4px   --s-2: 8px   --s-3: 12px  --s-4: 16px
--s-5: 20px  --s-6: 24px  --s-8: 32px  --s-12: 48px
```

## 🔤 Typography Classes

```html
<h1 class="h1">36px Bold</h1>
<h2 class="h2">28px Semibold</h2>
<h3 class="h3">22px Semibold</h3>
<p class="p">16px Regular</p>
<p class="small">14px</p>
```

## 🎴 Cards

```html
<div class="px-card">Standard glass card</div>
<div class="px-card px-card--strong">Less transparent</div>
<div class="px-card ai-processing">With pulse animation</div>
```

## 🔘 Buttons

```html
<button class="px-btn px-btn--primary">Primary</button>
<button class="px-btn px-btn--secondary">Secondary</button>
<button class="px-btn px-btn--ghost">Ghost</button>
```

## 📝 Forms

```html
<div class="px-field">
  <label class="px-label">Label</label>
  <input class="px-input" />
</div>
```

## 🏷️ Badges

```html
<div class="px-badge">Badge</div>
<div class="trust-badge">🔒 HIPAA Compliant</div>
```

## 🎯 Status Indicators

```html
<span class="status-indicator status-indicator--success"></span>
<span class="status-indicator status-indicator--warning"></span>
<span class="status-indicator status-indicator--error"></span>
<span class="status-indicator status-indicator--info"></span>
```

## 🎨 CSS Variables (Colors)

```css
var(--primary)    /* Brand color */
var(--accent)     /* CTA color */
var(--text)       /* Primary text */
var(--muted)      /* Secondary text */
var(--bg)         /* Background */
var(--panel)      /* Solid panel */
var(--card)       /* Glass card */
var(--border)     /* Border color */
```

## 📐 Border Radius

```css
var(--r-sm): 10px   var(--r-md): 14px
var(--r-lg): 18px   var(--r-xl): 24px
```

## 🌫️ Shadows

```css
var(--shadow-sm)  var(--shadow-md)  var(--shadow-lg)
```

## ⚡ Quick Copy Templates

### Health Card
```tsx
<div className="px-card" style={{ padding: "var(--s-6)" }}>
  <h3 className="h3">Heart Rate</h3>
  <p className="h1">72 <span className="small">bpm</span></p>
  <div className="px-badge">
    <span className="status-indicator status-indicator--success"></span>
    <span>Normal</span>
  </div>
</div>
```

### Form Field
```tsx
<div className="px-field">
  <label className="px-label">Blood Pressure</label>
  <input type="text" className="px-input" placeholder="120/80" />
</div>
```

### Action Button
```tsx
<button className="px-btn px-btn--primary">
  <span>✨</span>
  <span>Save Reading</span>
</button>
```

## 📱 Responsive Breakpoints

- Desktop: > 1024px (sidebar visible)
- Tablet: 768px - 1024px (sidebar hidden)
- Mobile: < 768px (reduced padding)
