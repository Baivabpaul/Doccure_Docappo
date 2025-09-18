// src/theme/theme.ts
import { createTheme } from "@mui/material/styles";
import { red, blue, indigo, grey } from "@mui/material/colors";

const theme = createTheme({
  palette: {
    primary: {
      main: blue[700],      // Professional deep blue
      light: blue[400],
      dark: blue[900],
      contrastText: "#fff",
    },
    secondary: {
      main: indigo[500],    // Accent indigo
      light: indigo[300],
      dark: indigo[700],
      contrastText: "#fff",
    },
    error: {
      main: red[600],
    },
    background: {
      default: grey[50],    // Clean background
      paper: "#fff",
    },
    text: {
      primary: grey[900],
      secondary: grey[700],
    },
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', 'Helvetica', 'Arial', sans-serif",
    h1: {
      fontWeight: 700,
      fontSize: "2.5rem",
      color: blue[900],     // Strong corporate heading
    },
    h2: {
      fontWeight: 600,
      fontSize: "2rem",
      color: blue[800],
    },
    h6: {
      fontWeight: 500,
      color: grey[800],
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.6,
    },
    button: {
      textTransform: "none", // Professional (not all caps)
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 10, // slightly sharper for corporate feel
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: "8px 20px",
          boxShadow: "none",
          ":hover": {
            boxShadow: "0 3px 8px rgba(0,0,0,0.15)",
          },
        },
        containedPrimary: {
          background: "linear-gradient(135deg, #1976d2 0%, #0d47a1 100%)", // Blue gradient
          ":hover": {
            background: "linear-gradient(135deg, #1565c0 0%, #0a3b8c 100%)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: blue[800],
        },
      },
    },
  },
});

export default theme;
