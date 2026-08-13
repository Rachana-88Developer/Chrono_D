import {
    Home,
    LayoutDashboard,
    User,
    Database,
    Brain,
    Lightbulb,
    Stethoscope,
    Shield,
    Settings,
    HelpCircle,
    FileText,
    Activity,
    Pill,
    Upload,
    Watch,
    MessageSquare,
    Calendar,
    FileCheck
} from "lucide-react";

export type NavItem = {
    title: string;
    href: string;
    icon?: any;
    children?: NavItem[];
};

export const NAVIGATION_TREE: NavItem[] = [
    // 1. Home
    {
        title: "Home",
        href: "/",
        icon: Home
    },

    // 2. Dashboard
    {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
        children: [
            { title: "Wellness Snapshot", href: "/dashboard/snapshot" },
            { title: "Alerts & Notifications", href: "/dashboard/alerts" },
            { title: "AI Highlights", href: "/dashboard/ai-highlights" },
            { title: "Tasks & Next Actions", href: "/dashboard/tasks" }
        ]
    },

    // 3. My Health Profile
    {
        title: "My Health Profile",
        href: "/profile",
        icon: User,
        children: [
            { title: "Personal Information", href: "/profile/personal" },
            { title: "Health Background", href: "/profile/background" },
            { title: "Lifestyle & Habits", href: "/profile/lifestyle" },
            { title: "Goals & Preferences", href: "/profile/goals" }
        ]
    },

    // 4. Data Sources
    {
        title: "Data Sources",
        href: "/data",
        icon: Database,
        children: [
            { title: "Care Plan", href: "/data/care-plan", icon: FileText },
            { title: "Lab Results", href: "/data/labs", icon: Activity },
            { title: "Wearables & Vitals", href: "/data/vitals", icon: Watch },
            { title: "Medications", href: "/data/medications", icon: Pill }
        ]
    },

    // 5. AI Insights
    {
        title: "AI Insights",
        href: "/ai-insights",
        icon: Brain,
        children: [
            { title: "Wellness Insights", href: "/ai-insights/wellness" },
            { title: "Clinical Insights", href: "/ai-insights/clinical" },
            { title: "Predictive Signals", href: "/ai-insights/predictive" },
            { title: "Explainability", href: "/ai-insights/explainability" }
        ]
    },

    // 6. Recommendations
    {
        title: "Recommendations",
        href: "/recommendations",
        icon: Lightbulb,
        children: [
            { title: "Lifestyle", href: "/recommendations/lifestyle" },
            { title: "Care Plan Tasks", href: "/recommendations/tasks" },
            { title: "Products & Services", href: "/recommendations/products" },
            { title: "History", href: "/recommendations/history" }
        ]
    },

    // 7. Telehealth (Optional)
    {
        title: "Telehealth",
        href: "/telehealth",
        icon: Stethoscope,
        children: [
            { title: "Providers", href: "/telehealth/providers" },
            { title: "Appointments", href: "/telehealth/appointments", icon: Calendar },
            { title: "Messaging", href: "/telehealth/messages", icon: MessageSquare },
            { title: "Shared Data", href: "/telehealth/shared" }
        ]
    },

    // 8. Consent & Privacy
    {
        title: "Consent & Privacy",
        href: "/consent",
        icon: Shield,
        children: [
            { title: "Consent Overview", href: "/consent/overview" },
            { title: "Data Permissions", href: "/consent/permissions" },
            { title: "Access Logs", href: "/consent/logs" },
            { title: "Data Rights", href: "/consent/rights" }
        ]
    },

    // 9. Settings
    {
        title: "Settings",
        href: "/settings",
        icon: Settings,
        children: [
            { title: "Account", href: "/settings/account" },
            { title: "Preferences", href: "/settings/preferences" },
            { title: "Integrations", href: "/settings/integrations" }
        ]
    },

    // 10. Help / Support
    {
        title: "Help & Support",
        href: "/help",
        icon: HelpCircle,
        children: [
            { title: "Help Center", href: "/help/center" },
            { title: "Contact Support", href: "/help/contact" },
            { title: "Legal & About", href: "/help/legal" }
        ]
    }
];
