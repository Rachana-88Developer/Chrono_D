import { createTheme } from "@mui/material/styles";

export const midnightTheme = createTheme({
    palette: {
        mode: "dark",
        primary: { main: "#38bdf8" },
        secondary: { main: "#2dd4bf" },
        background: { default: "#0f172a", paper: "#1e293b" },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    },
});
