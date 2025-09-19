import React from "react";
import {
  Box,
  Container,
  Typography,
  useTheme,
  useMediaQuery,
} from "@mui/material";

const HeroSection = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"), { noSsr: true });
  const isTablet = useMediaQuery(theme.breakpoints.down("md"), { noSsr: true });

  return (
    <Box
      sx={{
        position: "relative",
        color: "white",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        backgroundImage: `url('/images/about2.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        "::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          bgcolor: "rgba(0,0,0,0.55)",
          zIndex: 1,
        },
      }}
    >
      <Container
        maxWidth="md"
        sx={{ position: "relative", zIndex: 2 }}
      >
        <Typography
          variant="h1"
          component="h1"
          sx={{
            fontSize: isMobile ? "2.5rem" : isTablet ? "3rem" : "4.2rem",
            fontWeight: 700,
            mb: 1,
            color: "#0bf7e3ff "
          }}
        >
          About Us
        </Typography>
        <Typography
          variant="h6"
          sx={{
            color: "rgba(255,255,255,0.85)",
            fontWeight: 400,
            maxWidth: "600px",
            mx: "auto",
          }}
        >
          Learn more about our mission, values, and the amazing team driving our
          vision forward.
        </Typography>
      </Container>
    </Box>
  );
};


export default HeroSection