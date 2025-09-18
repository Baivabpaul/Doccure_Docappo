
import React from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Container,
  Box,
  Chip,
  useTheme,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PersonIcon from "@mui/icons-material/Person";
import EditCalendarIcon from "@mui/icons-material/EditCalendar";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import FamilyRestroomIcon from "@mui/icons-material/FamilyRestroom";

const faqData = [
  {
    question: "How do I book an appointment with a doctor?",
    answer:
      "You can book an appointment by selecting your preferred doctor and available time slot through our online booking system.",
    icon: <CalendarTodayIcon />,
  },
  {
    question: "Can I request a specific doctor when booking my appointment?",
    answer:
      "Yes, you can choose a specific doctor from our list when scheduling your appointment.",
    icon: <PersonIcon />,
  },
  {
    question: "What should I do if I need to cancel or reschedule my appointment?",
    answer:
      "You can cancel or reschedule your appointment via your account dashboard or by contacting our support team.",
    icon: <EditCalendarIcon />,
  },
  {
    question: "What if I'm running late for my appointment?",
    answer:
      "Please inform us as soon as possible. Depending on availability, we may adjust your appointment time or reschedule you.",
    icon: <AccessTimeIcon />,
  },
  {
    question: "Can I book appointments for family members or dependents?",
    answer:
      "Yes, our system allows you to manage and book appointments for multiple family members or dependents.",
    icon: <FamilyRestroomIcon />,
  },
];

const FAQSection = () => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        background: `linear-gradient(135deg, ${theme.palette.grey[50]}, ${theme.palette.grey[100]})`,
        py: 8,
      }}
    >
      <Container maxWidth="md">
        {/* Header */}
        <Box textAlign="center" mb={6}>
          <Chip
            label="FAQ'S"
            color="primary"
            sx={{
              fontWeight: "bold",
              fontSize: "0.9rem",
              px: 2,
              py: 1,
              borderRadius: "8px",
            }}
          />
          <Typography
            variant="h4"
            fontWeight="bold"
            mt={2}
            sx={{ color: theme.palette.text.primary }}
          >
            Your Questions Answered
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ color: theme.palette.text.secondary, mt: 1 }}
          >
            Find quick answers to the most common queries.
          </Typography>
        </Box>

        {/* FAQ Items */}
        {faqData.map((item, index) => (
          <Accordion
            key={index}
            sx={{
              mb: 2,
              borderRadius: 3,
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              overflow: "hidden",
              "&:before": { display: "none" },
              transition: "all 0.3s ease",
              "&:hover": {
                boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
              },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: "primary.main" }} />}
              aria-controls={`panel${index}-content`}
              id={`panel${index}-header`}
              sx={{
                backgroundColor: theme.palette.background.paper,
                px: 3,
                py: 2,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    backgroundColor: theme.palette.primary.light,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    fontSize: 20,
                  }}
                >
                  {item.icon}
                </Box>
                <Typography
                  fontWeight="600"
                  variant="subtitle1"
                  sx={{ color: theme.palette.text.primary }}
                >
                  {item.question}
                </Typography>
              </Box>
            </AccordionSummary>
            <AccordionDetails
              sx={{
                backgroundColor: theme.palette.grey[50],
                px: 3,
                py: 2,
              }}
            >
              <Typography variant="body1" sx={{ color: theme.palette.text.secondary }}>
                {item.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>
    </Box>
  );
};

export default FAQSection;
