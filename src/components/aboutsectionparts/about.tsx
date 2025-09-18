import React from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import HistoryIcon from '@mui/icons-material/History';
import MissionIcon from '@mui/icons-material/Flag';
import VisionIcon from '@mui/icons-material/Visibility';
import FutureIcon from '@mui/icons-material/TrendingUp';


const AboutSection = () => (
  <Box
    sx={{
      py: { xs: 6, md: 10 },
      background: "linear-gradient(135deg, #f9fafb, #eef2f7)",
      position: "relative",
      overflow: "hidden",
      "&::before": {
        content: '""',
        position: "absolute",
        top: -100,
        right: -100,
        width: 300,
        height: 300,
        borderRadius: "50%",
        background: "linear-gradient(135deg, rgba(2, 132, 199, 0.1) 0%, transparent 70%)",
        zIndex: 0,
      },
      "&::after": {
        content: '""',
        position: "absolute",
        bottom: -100,
        left: -100,
        width: 300,
        height: 300,
        borderRadius: "50%",
        background: "linear-gradient(135deg, transparent 0%, rgba(2, 132, 199, 0.1) 70%)",
        zIndex: 0,
      },
    }}
  >
    <Container sx={{ position: "relative", zIndex: 1 }}>
      {/* Section Heading with Animation */}
      <Box
        sx={{
          textAlign: "center",
          mb: 4,
          "&:hover": {
            transform: "translateY(-5px)",
            transition: "transform 0.3s ease",
          }
        }}
      >
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#0284C7",
            textTransform: "none",
            borderRadius: "25px",
            px: 4,
            py: 1.2,
            fontWeight: 700,
            fontSize: 20,
            boxShadow: "0 10px 20px rgba(2, 132, 199, 0.3)",
            "&:hover": {
              backgroundColor: "#0369A1",
              transform: "translateY(-2px)",
              boxShadow: "0 15px 25px rgba(2, 132, 199, 0.4)",
            },
            transition: "all 0.3s ease",
          }}
        >
          About Doccure
        </Button>
      </Box>

      {/* Intro Text with Fade Effect */}
      <Typography
        variant="h6"
        align="center"
        maxWidth="md"
        sx={{
          mx: "auto",
          mb: 6,
          fontWeight: 400,
          color: "text.secondary",
          lineHeight: 1.8,
          background: "linear-gradient(135deg, #64748B, #475569)",
          backgroundClip: "text",
          textFillColor: "transparent",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          px: { xs: 2, md: 0 },
        }}
      >
        We are a passionate team dedicated to delivering the best healthcare
        services to our patients. Our mission is to provide accessible, reliable,
        and innovative solutions that empower individuals to lead healthier lives.
      </Typography>

      {/* Enhanced Accordion Section */}
      <Box sx={{ maxWidth: "md", mx: "auto" }}>
        {[
          {
            title: "Our History",
            icon: <HistoryIcon />,
            color: "#0284C7",
            bg: "linear-gradient(135deg, #0284C7, #0EA5E9)",
            text: `Founded in 2010, Doccure began as a small clinic with a big vision - 
            to make quality healthcare accessible to everyone. Over the past decade, 
            we've grown into a comprehensive healthcare network serving over 500,000 
            patients annually. Our journey has been marked by innovation, compassion, 
            and an unwavering commitment to patient care.`,
          },
          {
            title: "Our Mission",
            icon: <MissionIcon />,
            color: "#8B5CF6",
            bg: "linear-gradient(135deg, #8B5CF6, #A78BFA)",
            text: `To provide exceptional, accessible, and affordable healthcare services 
            through innovation, technology, and compassionate care. We strive to empower 
            our patients with the knowledge and tools they need to take control of their 
            health and wellbeing.`,
          },
          {
            title: "Our Vision",
            icon: <VisionIcon />,
            color: "#10B981",
            bg: "linear-gradient(135deg, #10B981, #34D399)",
            text: `To be the leading healthcare provider known for revolutionizing patient care 
            through cutting-edge technology, research, and a human-centered approach. We envision 
            a future where quality healthcare is accessible to all, regardless of geographical 
            or economic barriers.`,
          },
          {
            title: "Future Scope",
            icon: <FutureIcon />,
            color: "#F59E0B",
            bg: "linear-gradient(135deg, #F59E0B, #FBBF24)",
            text: `Looking ahead, Doccure is investing in AI-driven diagnostics, telemedicine expansion, 
            and personalized medicine. We plan to establish 50 new specialized centers by 2025 and 
            launch our mobile health initiative to reach remote communities. Our research division 
            is working on innovative treatments for chronic diseases, aiming to improve outcomes for 
            millions of patients worldwide.`,
          },
        ].map((item, index) => (
          <Accordion
            key={index}
            sx={{
              mb: 2,
              borderRadius: "12px!important",
              overflow: "hidden",
              boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
              transition: "all 0.3s ease",
              "&:before": { display: "none" },
              "&:hover": {
                boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
                transform: "translateY(-2px)",
              },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: "white" }} />}
              sx={{
                background: item.bg,
                color: "white",
                py: 1.5,
                transition: "all 0.3s ease",
                "&:hover": {
                  background: `${item.bg}, linear-gradient(rgba(255,255,255,0.1), rgba(255,255,255,0.1))`,
                },
                "&.Mui-expanded": {
                  minHeight: 48,
                  py: 1.5,
                },
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: "white",
                    color: item.color,
                    borderRadius: "50%",
                    width: 36,
                    height: 36,
                    mr: 2,
                    boxShadow: "0 3px 8px rgba(0,0,0,0.15)",
                    transition: "all 0.3s ease",
                    ".MuiAccordionSummary-root:hover &": {
                      transform: "scale(1.1)",
                    },
                  }}
                >
                  {item.icon}
                </Box>
                <Typography variant="h6" fontWeight={600} fontSize={18}>
                  {item.title}
                </Typography>
              </Box>
            </AccordionSummary>
            <AccordionDetails
              sx={{
                background: "rgba(255,255,255,0.7)",
                backdropFilter: "blur(10px)",
                borderTop: `1px solid ${item.color}20`,
                py: 3,
              }}
            >
              <Typography
                sx={{
                  color: "text.secondary",
                  lineHeight: 1.7,
                  fontSize: 16,
                }}
              >
                {item.text}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Container>
  </Box>
);


export default AboutSection