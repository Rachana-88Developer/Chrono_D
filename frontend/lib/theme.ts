export type Theme = "classic" | "midnight" | "aurora";

export function setTheme(theme: Theme) {
    const safe = ["classic", "midnight", "aurora"].includes(theme) ? theme : "classic";
    if (typeof document !== 'undefined') {
        document.documentElement.setAttribute("data-theme", safe);
        localStorage.setItem("praxiaone_theme", safe);
    }
}

export function cycleTheme(): Theme {
    if (typeof document === 'undefined') return 'classic';
    const current = document.documentElement.getAttribute("data-theme") as Theme || "classic";
    const themes: Theme[] = ["classic", "midnight", "aurora"];
    const nextIdx = (themes.indexOf(current) + 1) % themes.length;
    const next = themes[nextIdx];
    setTheme(next);
    return next;
}

export function getTheme(): Theme {
    if (typeof window === 'undefined') return 'classic';
    return (localStorage.getItem("praxiaone_theme") as Theme) || "classic";
}

export function initTheme() {
    if (typeof window === 'undefined') return;
    const saved = localStorage.getItem("praxiaone_theme") || "classic";
    setTheme(saved as Theme);
}
