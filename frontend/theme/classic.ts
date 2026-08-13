import { createTheme } from "@mui/material/styles";

export const classicTheme = createTheme({
    palette: {
        mode: "light",
        primary: { main: "#0ea5e9" },
        secondary: { main: "#14b8a6" },
        background: { default: "#ffffff", paper: "#f8fafc" },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    },
});
