

import React from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Avatar,
  useTheme,
  useMediaQuery,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  IconButton,
} from "@mui/material";
import Header from "@/layout/header/header";
import Footer from "@/layout/footer/footer";
import { Star, FormatQuote } from "@mui/icons-material";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import HistoryIcon from '@mui/icons-material/History';
import MissionIcon from '@mui/icons-material/Flag';
import VisionIcon from '@mui/icons-material/Visibility';
import FutureIcon from '@mui/icons-material/TrendingUp';
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";


// ================== Hero Section ==================
const HeroSection = () => {
  const theme = useTheme();
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        position: "relative",
        color: "white",
        minHeight: "100vh", // full screen height
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        backgroundImage: `url('/images/about2.avif')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed", // parallax effect
        "::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          bgcolor: "rgba(0,0,0,0.55)", // dark overlay
          zIndex: 1,
        },
      }}
    >
      <Container
        maxWidth="md"
        sx={{ position: "relative", zIndex: 2 }} // keep content above overlay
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
            color: "rgba(255,255,255,0.85)", // softer white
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

// ================== About Section ==================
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

// ================== Terstimonial Section ==================
const testimonials = [
  {
    name: "Deny Hendrawan",
    country: "United States",
    title: "Nice Treatment",
    feedback:
      "I had a wonderful experience the staff was friendly and attentive, and Dr. Smith took the time to explain everything clearly.",
    avatar: "/images/avatar-1.jpg",
    rating: 5,
  },
  {
    name: "Sarah Johnson",
    country: "Canada",
    title: "Professional Staff",
    feedback:
      "The doctors were very professional and made me feel comfortable throughout the entire treatment. I highly recommend them!",
    avatar: "/images/avatar-2.jpg",
    rating: 5,
  },
  {
    name: "Michael Lee",
    country: "Australia",
    title: "Highly Recommended",
    feedback:
      "Booking was smooth, and the care I received was exceptional. Highly recommend to others!.I am looking forward to my next appointment.",
    avatar: "/images/avatar-3.jpg",
    rating: 4,
  },
];

const ValuesSection = () => (
  <Box
    sx={{
      background:
        "linear-gradient(135deg, #0b0a3bff 0%, #275cbdff 50%, #99eee7ff 100%)",
      py: { xs: 6, md: 10 },
      position: "relative",
      overflow: "hidden",
    }}
  >
    <Container maxWidth="lg">
      
      <Box sx={{ textAlign: "center", mb: 8 }}>
        <Button
          variant="contained"
          sx={{
            background: "linear-gradient(135deg, #0284C7, #0EA5E9)",
            textTransform: "none",
            borderRadius: "30px",
            px: 4,
            py: 1.5,
            fontWeight: 700,
            fontSize: 18,
            boxShadow: "0 8px 25px rgba(2,132,199,0.4)",
            "&:hover": {
              background: "linear-gradient(135deg, #0369A1, #0284C7)",
              transform: "translateY(-3px)",
              boxShadow: "0 12px 30px rgba(2,132,199,0.6)",
            },
            transition: "all 0.3s ease",
          }}
        >
          What Our Patients Say
        </Button>
      </Box>

      
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "center",
          alignItems: "stretch",
          gap: { xs: 3, md: 4 },
          flexWrap: "wrap",
        }}
      >
        {testimonials.map((item, index) => (
          <Card
            key={index}
            sx={{
              flex: {
                xs: "1 1 100%",
                sm: "1 1 calc(50% - 16px)",
                md: "1 1 calc(33.333% - 24px)",
              },
              maxWidth: { xs: "100%", sm: "48%", md: "32%" },
              p: 4,
              borderRadius: "24px",
              position: "relative",
              overflow: "hidden",
              backdropFilter: "blur(14px)",
             
              background: "white", 
              border: "1px solid rgba(255, 255, 255, 0.15)",
              boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
              transition: "all 0.35s ease",
              "&:hover": {
                transform: "translateY(-8px)",
                border: "1px solid rgba(11,247,227,0.4)",
                boxShadow: "0 12px 35px rgba(0,0,0,0.35)",
              },
            }}
          >
            <CardContent>
              
              <FormatQuote
                sx={{
                  position: "absolute",
                  top: 24,
                  right: 24,
                  fontSize: 80,
                  transform: "rotate(180deg)",
                  color: "#fbbf24",
                }}
              />

              
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                {[...Array(item.rating)].map((_, i) => (
                  <Star
                    key={i}
                    sx={{
                      color: "#fbbf24",
                      fontSize: 22,
                      transition: "transform 0.25s ease",
                      "&:hover": { transform: "scale(1.15)" },
                    }}
                  />
                ))}
              </Box>

            
              <Typography
                variant="h6"
                fontWeight={700}
                sx={{ mb: 1.5, color: "bl", letterSpacing: 0.5 }}
              >
                {item.title}
              </Typography>

          
              <Typography
                variant="body1"
                sx={{
                  mb: 3,
                  color: "black",
                  fontStyle: "italic",
                  lineHeight: 1.75,
                }}
              >
                &quot;{item.feedback}&quot;
              </Typography>

            
              <Box sx={{ display: "flex", alignItems: "center", mt: 2 }}>
                <Avatar
                  src={item.avatar}
                  alt={item.name}
                  sx={{
                    width: 60,
                    height: 60,
                    border: "3px solid #0bf7e3",
                    boxShadow: "0 0 15px rgba(11,247,227,0.5)",
                  }}
                />
                <Box sx={{ ml: 2 }}>
                  <Typography
                    fontWeight={700}
                    sx={{ color: "black", fontSize: 16 }}
                  >
                    {item.name}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "black" }}
                  >
                    {item.country}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Container>
  </Box>
);



// ================== Team Section ==================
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
    <Box sx={{ textAlign: "center", mb: 4 }}>
      <Button
        disableRipple
        variant="contained"
        sx={{
          background: "linear-gradient(135deg, #0284C7, #0369A1)",
          textTransform: "none",
          borderRadius: "25px",
          px: 4,
          py: 1.5,
          fontWeight: 700,
          fontSize: 18,
          boxShadow: "0 4px 12px rgba(2,132,199,0.4)",
          "&:hover": {
            background: "linear-gradient(135deg, #0369A1, #0284C7)",
            transform: "translateY(-2px)",
            boxShadow: "0 6px 16px rgba(2,132,199,0.5)",
          },
          transition: "all 0.3s ease",
        }}
      >
        Meet Our Team
      </Button>
      <Typography
        variant="h5"
        sx={{
          mt: 2,
          fontWeight: 600,
          color: "text.primary",
        }}
      >
        The People Behind Our Success
      </Typography>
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
            flex: "1 1 260px",
            textAlign: "center",
            p: 3,
            maxWidth: 320,
            mx: "auto",
            borderRadius: "20px",
            boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
            transition: "all 0.3s ease",
            "&:hover": {
              transform: "translateY(-8px)",
              boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
            },
          }}
        >
          <Avatar
            alt={member.name}
            src={member.image}
            sx={{
              width: 100,
              height: 100,
              mx: "auto",
              mb: 2,
              boxShadow: "0 4px 12px rgba(2,132,199,0.3)",
              bgcolor: "primary.main",
            }}
          >
            {member.name.charAt(0)}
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
            <Box sx={{ mt: 2, display: "flex", justifyContent: "center", gap: 2 }}>
              <IconButton
                component="a"
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  color: "#0A66C2",
                  "&:hover": { color: "#004182", transform: "scale(1.2)" },
                  transition: "all 0.2s ease-in-out",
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
                  "&:hover": { color: "#0d8ddb", transform: "scale(1.2)" },
                  transition: "all 0.2s ease-in-out",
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


// ================== Main Page ==================
const AboutUsPage = () => {
  return (
    <>
      <Header />
      <Box>
        <HeroSection />
        <AboutSection />
        <ValuesSection />
        <TeamSection />
      </Box>
      <Footer />
    </>
  );
};

export default AboutUsPage;
