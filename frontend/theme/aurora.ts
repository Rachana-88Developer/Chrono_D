import { createTheme } from "@mui/material/styles";

export const auroraTheme = createTheme({
    palette: {
        mode: "light",
        primary: { main: "#8b5cf6" },
        secondary: { main: "#ec4899" },
        background: { default: "#fdf4ff", paper: "#ffffff" },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    },
});
