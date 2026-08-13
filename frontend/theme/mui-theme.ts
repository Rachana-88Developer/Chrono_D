// theme/mui-theme.ts
// Material UI theme configuration that maps to PraxiaOne design tokens

import { createTheme, ThemeOptions } from '@mui/material/styles';

/**
 * Creates a Material UI theme that uses PraxiaOne CSS variables
 * This ensures consistency between custom CSS components and MUI components
 */
export function createPraxiaTheme(): ThemeOptions {
    return createTheme({
        palette: {
            mode: 'light', // This will be overridden by CSS variables
            primary: {
                main: '#0ea5e9', // Fallback, actual value from var(--primary)
            },
            secondary: {
                main: '#22c55e', // Fallback, actual value from var(--accent)
            },
            background: {
                default: '#f7fbff',
                paper: '#ffffff',
            },
            text: {
                primary: '#0b1b2a',
                secondary: '#5b6b7a',
            },
        },

        typography: {
            fontFamily: 'var(--font-sans)',
            h1: {
                fontSize: 'var(--text-3xl)',
                lineHeight: 'var(--lh-tight)',
                fontWeight: 'var(--fw-bold)',
                letterSpacing: '-0.02em',
            },
            h2: {
                fontSize: 'var(--text-2xl)',
                lineHeight: 'var(--lh-tight)',
                fontWeight: 'var(--fw-semibold)',
            },
            h3: {
                fontSize: 'var(--text-xl)',
                lineHeight: 'var(--lh-tight)',
                fontWeight: 'var(--fw-semibold)',
            },
            body1: {
                fontSize: 'var(--text-md)',
                lineHeight: 'var(--lh-normal)',
            },
            body2: {
                fontSize: 'var(--text-sm)',
                lineHeight: 'var(--lh-normal)',
            },
        },

        shape: {
            borderRadius: 14, // var(--r-md)
        },

        shadows: [
            'none',
            'var(--shadow-sm)',
            'var(--shadow-sm)',
            'var(--shadow-md)',
            'var(--shadow-md)',
            'var(--shadow-md)',
            'var(--shadow-md)',
            'var(--shadow-md)',
            'var(--shadow-lg)',
            'var(--shadow-lg)',
            'var(--shadow-lg)',
            'var(--shadow-lg)',
            'var(--shadow-lg)',
            'var(--shadow-lg)',
            'var(--shadow-lg)',
            'var(--shadow-lg)',
            'var(--shadow-lg)',
            'var(--shadow-lg)',
            'var(--shadow-lg)',
            'var(--shadow-lg)',
            'var(--shadow-lg)',
            'var(--shadow-lg)',
            'var(--shadow-lg)',
            'var(--shadow-lg)',
            'var(--shadow-lg)',
        ],

        components: {
            MuiButton: {
                styleOverrides: {
                    root: {
                        textTransform: 'none',
                        borderRadius: '12px',
                        padding: '10px 16px',
                        fontWeight: 'var(--fw-medium)',
                        transition: 'all var(--dur-2) var(--ease)',
                    },
                    contained: {
                        background: 'linear-gradient(90deg, var(--accent), color-mix(in srgb, var(--accent) 70%, #000 30%))',
                        '&:hover': {
                            background: 'linear-gradient(90deg, var(--accent), color-mix(in srgb, var(--accent) 60%, #000 40%))',
                            transform: 'translateY(-1px)',
                            boxShadow: 'var(--shadow-md)',
                        },
                        '&:active': {
                            transform: 'translateY(1px)',
                        },
                    },
                    outlined: {
                        borderColor: 'var(--border)',
                        color: 'var(--text)',
                        '&:hover': {
                            background: 'color-mix(in srgb, var(--panel) 85%, transparent)',
                            borderColor: 'var(--border)',
                        },
                    },
                    text: {
                        color: 'var(--muted)',
                        '&:hover': {
                            background: 'color-mix(in srgb, var(--panel) 80%, transparent)',
                        },
                    },
                },
            },

            MuiCard: {
                styleOverrides: {
                    root: {
                        background: 'var(--card)',
                        backdropFilter: 'blur(var(--glass-blur)) saturate(var(--glass-sat))',
                        border: 'var(--border-w) solid var(--border)',
                        borderRadius: 'var(--r-xl)',
                        boxShadow: 'var(--shadow-md)',
                    },
                },
            },

            MuiPaper: {
                styleOverrides: {
                    root: {
                        background: 'var(--card)',
                        backdropFilter: 'blur(var(--glass-blur)) saturate(var(--glass-sat))',
                        borderRadius: 'var(--r-lg)',
                    },
                },
            },

            MuiTextField: {
                styleOverrides: {
                    root: {
                        '& .MuiOutlinedInput-root': {
                            background: 'var(--panel)',
                            borderRadius: '12px',
                            '& fieldset': {
                                borderColor: 'var(--border)',
                                borderWidth: 'var(--border-w)',
                            },
                            '&:hover fieldset': {
                                borderColor: 'color-mix(in srgb, var(--primary) 45%, var(--border))',
                            },
                            '&.Mui-focused fieldset': {
                                borderColor: 'color-mix(in srgb, var(--primary) 65%, var(--border))',
                                boxShadow: '0 0 0 var(--focus-w) var(--ring)',
                            },
                        },
                        '& .MuiInputLabel-root': {
                            color: 'var(--muted)',
                            fontSize: 'var(--text-sm)',
                            fontWeight: 'var(--fw-medium)',
                        },
                    },
                },
            },

            MuiChip: {
                styleOverrides: {
                    root: {
                        background: 'color-mix(in srgb, var(--panel) 85%, transparent)',
                        border: 'var(--border-w) solid var(--divider)',
                        color: 'var(--muted)',
                        borderRadius: '999px',
                        fontSize: 'var(--text-sm)',
                    },
                },
            },

            MuiAppBar: {
                styleOverrides: {
                    root: {
                        background: 'var(--surface)',
                        backdropFilter: 'blur(var(--glass-blur)) saturate(var(--glass-sat))',
                        borderBottom: 'var(--border-w) solid var(--divider)',
                        boxShadow: 'none',
                    },
                },
            },

            MuiDrawer: {
                styleOverrides: {
                    paper: {
                        background: 'var(--panel)',
                        borderRight: 'var(--border-w) solid var(--divider)',
                    },
                },
            },

            MuiListItemButton: {
                styleOverrides: {
                    root: {
                        borderRadius: '14px',
                        margin: 'var(--s-1) 0',
                        color: 'var(--muted)',
                        transition: 'all var(--dur-2) var(--ease)',
                        '&:hover': {
                            background: 'color-mix(in srgb, var(--panel) 80%, transparent)',
                            color: 'var(--text)',
                        },
                        '&.Mui-selected': {
                            background: 'color-mix(in srgb, var(--primary) 14%, var(--panel))',
                            borderColor: 'color-mix(in srgb, var(--primary) 22%, var(--divider))',
                            color: 'var(--text)',
                            '&:hover': {
                                background: 'color-mix(in srgb, var(--primary) 18%, var(--panel))',
                            },
                        },
                    },
                },
            },

            MuiBadge: {
                styleOverrides: {
                    badge: {
                        background: 'var(--accent)',
                        color: 'white',
                        fontWeight: 'var(--fw-semibold)',
                    },
                },
            },
        },
    });
}

export const praxiaTheme = createPraxiaTheme();
