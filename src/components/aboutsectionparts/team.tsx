import React from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Avatar,
  Button,
  IconButton,
} from "@mui/material";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";


const teamMembers = [
  {
    name: "Dr. Sarah Johnson",
    role: "Founder & CEO",
    image: "/images/team-1.jpeg",
    linkedin: "https://www.linkedin.com/in/sarahjohnson",
    twitter: "https://twitter.com/sarahjohnson",
  },
  {
    name: "Michael Lee",
    role: "Chief Technology Officer",
    image: "/images/team-2.jpeg",
    linkedin: "https://www.linkedin.com/in/michaellee",
    twitter: "https://twitter.com/michaellee",
  },
  {
    name: "Emily Davis",
    role: "Head of Operations",
    image: "/images/team-3.jpeg",
    linkedin: "https://www.linkedin.com/in/emilydavis",
    twitter: "https://twitter.com/emilydavis",
  },
];

const TeamSection = () => (
  <Container sx={{ py: { xs: 6, md: 10 } }}>
    {/* Section Heading */}
    <Box sx={{ textAlign: "center", mb: 6 }}>
      <Button
        disableRipple
        variant="contained"
        sx={{
          background: "linear-gradient(135deg, #0284C7, #06B6D4)",
          textTransform: "none",
          borderRadius: "25px",
          px: 4,
          py: 1.5,
          fontWeight: 700,
          fontSize: 18,
          boxShadow: "0 6px 20px rgba(2,132,199,0.4)",
          "&:hover": {
            background: "linear-gradient(135deg, #06B6D4, #0284C7)",
            transform: "translateY(-3px)",
            boxShadow: "0 8px 24px rgba(2,132,199,0.5)",
          },
          transition: "all 0.3s ease",
        }}
      >
        Meet Our Team
      </Button>
    </Box>

    {/* Team Cards */}
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        justifyContent: "center",
        alignItems: "stretch",
        gap: 4,
        mt: 6,
        flexWrap: "wrap",
      }}
    >
      {teamMembers.map((member, index) => (
        <Card
          key={index}
          sx={{
            flex: "1 1 280px",
            textAlign: "center",
            p: 4,
            maxWidth: 320,
            mx: "auto",
            borderRadius: "24px",
            backdropFilter: "blur(12px)",
            background: "rgba(255,255,255,0.9)",
            border: "1px solid rgba(2,132,199,0.15)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
            transition: "all 0.7s ease",
            "&:hover": {
              transform: "translateY(-12px) scale(1.03)",
              boxShadow: "0 16px 40px rgba(0,0,0,0.15)",
            },
          }}
        >
          <Avatar
            alt={member.name}
            src={member.image}
            sx={{
              width: 110,
              height: 110,
              mx: "auto",
              mb: 2,
              border: "3px solid white",
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "scale(1.08)",
              },
            }}
          >
            {member.name?.charAt(0) || "?"}
          </Avatar>
          <CardContent>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "text.primary" }}
            >
              {member.name}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                mt: 1,
                color: "primary.main",
                fontWeight: 500,
                letterSpacing: 0.5,
              }}
            >
              {member.role}
            </Typography>

            {/* Social Media Icons */}
            <Box
              sx={{
                mt: 2,
                display: "flex",
                justifyContent: "center",
                gap: 2,
              }}
            >
              <IconButton
                component="a"
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  color: "#0A66C2",
                  backgroundColor: "rgba(10,102,194,0.08)",
                  "&:hover": {
                    color: "#fff",
                    backgroundColor: "#0A66C2",
                    transform: "scale(1.2)",
                    boxShadow: "0 6px 16px rgba(10,102,194,0.4)",
                  },
                  transition: "all 0.25s ease-in-out",
                }}
              >
                <LinkedInIcon />
              </IconButton>
              <IconButton
                component="a"
                href={member.twitter}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  color: "#1DA1F2",
                  backgroundColor: "rgba(29,161,242,0.08)",
                  "&:hover": {
                    color: "#fff",
                    backgroundColor: "#1DA1F2",
                    transform: "scale(1.2)",
                    boxShadow: "0 6px 16px rgba(29,161,242,0.4)",
                  },
                  transition: "all 0.25s ease-in-out",
                }}
              >
                <TwitterIcon />
              </IconButton>
            </Box>
          </CardContent>
        </Card>
      ))}
    </Box>
  </Container>
);


export default TeamSection