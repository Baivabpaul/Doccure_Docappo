import React from "react";
import { Box, Typography, Link, IconButton } from "@mui/material";
import { Facebook, Twitter, Instagram, LinkedIn } from "@mui/icons-material";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        background: `
          linear-gradient(135deg, #0a0a0a, #1a1a1a, #2a2a2a),
          radial-gradient(circle at 25% 30%, rgba(255, 255, 255, 0.05), transparent 60%),
          radial-gradient(circle at 75% 70%, rgba(255, 255, 255, 0.05), transparent 60%)
        `,
        backgroundBlendMode: "overlay",
        color: "#fff",
        px: { xs: 2, sm: 4, md: 10 },
        pt: "41px",
        pb: "11px",
        boxShadow: "0 -4px 20px rgba(0,0,0,0.6)",
      }}
    >

      <Box
        display="flex"
        flexWrap="wrap"
        justifyContent="space-between"
        gap={{ xs: 5, sm: 6, md: 8 }}
      >

        {/* Column 1: About */}
        <Box
          flex={{ xs: "1 1 100%", sm: "1 1 45%", md: "1 1 22%" }}
          display="flex"
          flexDirection="column"
          textAlign={{ xs: "center", sm: "left" }}
          alignItems={{ xs: "center", sm: "flex-start" }}
        >
          <Typography
            variant="h5"
            gutterBottom
            sx={{
              fontWeight: "bold",
              mb: 2,
              borderBottom: "2px solid #1976d2",
              display: "inline-block",
              pb: 0.5,
              color: "#64b5f6",
            }}
          >
            About Us
          </Typography>
          <Typography
            variant="body1"
            sx={{ mb: 2, lineHeight: 1.8, color: "#ccc" }}
          >
            We are committed to providing the best services with quality and
            reliability.
          </Typography>
          <Box
            display="flex"
            gap={2}
            p={0}
          >
            {[
              { icon: <Facebook fontSize="large" />, color: "#1877f2" },
              { icon: <Twitter fontSize="large" />, color: "#1da1f2" },
              { icon: <Instagram fontSize="large" />, color: "#e1306c" },
              { icon: <LinkedIn fontSize="large" />, color: "#0a66c2" },
            ].map((item, i) => (
              <IconButton
                key={i}
                href="#"
                sx={{
                  color: "#fff",
                  p: 0,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    color: item.color,
                    transform: "scale(1.2)",
                  },
                }}
              >
                {item.icon}
              </IconButton>
            ))}
          </Box>
        </Box>

        {/* Column 2: Quick Links */}
        <Box
          flex={{ xs: "1 1 100%", sm: "1 1 45%", md: "1 1 22%" }}
          textAlign={{ xs: "center", sm: "left" }}
        >
          <Typography
            variant="h5"
            gutterBottom
            sx={{
              fontWeight: "bold",
              mb: 2,
              borderBottom: "2px solid #1976d2",
              display: "inline-block",
              pb: 0.5,
              color: "#64b5f6"
            }}
          >
            Quick Links
          </Typography>
          <Box
            display="flex"
            flexDirection="column"
            alignItems={{ xs: "center", sm: "flex-start" }}
          >
            {["Home", "About", "Departments", "Contact"].map((link) => (
              <Link
                key={link}
                href="#"
                color="inherit"
                underline="hover"
                sx={{
                  mb: 1.5,
                  fontSize: { xs: "1rem", sm: "1.1rem" },
                  color: "#bbb",
                  transition: "color 0.3s ease",
                  "&:hover": { color: "#1976d2" },
                }}
              >
                {link}
              </Link>
            ))}
          </Box>
        </Box>

        {/* Column 3: Resources */}
        <Box
          flex={{ xs: "1 1 100%", sm: "1 1 45%", md: "1 1 22%" }}
          textAlign={{ xs: "center", sm: "left" }}
        >
          <Typography
            variant="h5"
            gutterBottom
            sx={{
              fontWeight: "bold",
              mb: 2,
              borderBottom: "2px solid #1976d2",
              display: "inline-block",
              pb: 0.5,
              color: "#64b5f6",
            }}
          >
            Resources
          </Typography>
          <Box
            display="flex"
            flexDirection="column"
            alignItems={{ xs: "center", sm: "flex-start" }}
          >
            {["Login", "Register", "Departments", "Privacy Policy"].map(
              (link) => (
                <Link
                  key={link}
                  href="#"
                  color="inherit"
                  underline="hover"
                  sx={{
                    mb: 1.5,
                    fontSize: { xs: "1rem", sm: "1.1rem" },
                    color: "#bbb",
                    transition: "color 0.3s ease",
                    "&:hover": { color: "#1976d2" },
                  }}
                >
                  {link}
                </Link>
              )
            )}
          </Box>
        </Box>
      </Box>

      {/* Bottom line */}
      <Box
        textAlign="center"
        mt={6}
        pt={3}
        sx={{
          position: "relative",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "1px",
            background: "linear-gradient(to right, transparent, #64b5f6, transparent)",
          },
        }}
      >
        <Typography
          variant="body2"
          sx={{
            color: "#64b5f6",
            fontSize: { xs: "0.9rem", sm: "1rem" },
            letterSpacing: 0.5,
            py: 2,
          }}
        >
          &copy; {new Date().getFullYear()} Your Company. All rights reserved.
        </Typography>
      </Box>

    </Box>
  );
};

export default Footer;
