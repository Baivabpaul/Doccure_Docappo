import React from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Avatar,
  Button,
} from "@mui/material";
import { Star, FormatQuote } from "@mui/icons-material";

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
                sx={{ mb: 1.5, color: "black", letterSpacing: 0.5 }}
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

export default ValuesSection