// // components/WhyBookWithUs.js
// import React from "react";
// import { Box, Container, Grid, Typography, Button, useTheme, useMediaQuery } from "@mui/material";
// import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
// import FavoriteIcon from "@mui/icons-material/Favorite";
// import EventAvailableIcon from "@mui/icons-material/EventAvailable";

// const reasons = [
//   {
//     icon: <MedicalServicesIcon sx={{ color: "#F97316", fontSize: { xs: 28, sm: 32 } }} />,
//     title: "Follow-Up Care",
//     description:
//       "We ensure continuity of care through regular follow-ups and communication, helping you stay on track with health goals.",
//   },
//   {
//     icon: <FavoriteIcon sx={{ color: "#7C3AED", fontSize: { xs: 28, sm: 32 } }} />,
//     title: "Patient-Centered Approach",
//     description:
//       "We prioritize your comfort and preferences, tailoring our services to meet your individual needs and Care from Our Experts",
//   },
//   {
//     icon: <EventAvailableIcon sx={{ color: "#0284C7", fontSize: { xs: 28, sm: 32 } }} />,
//     title: "Convenient Access",
//     description:
//       "Easily book appointments online or through our dedicated customer service team, with flexible hours to fit your schedule.",
//   },
// ];

// export default function BookWithUs() {
//   const theme = useTheme();
//   const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
//   const isMediumScreen = useMediaQuery(theme.breakpoints.down("md"));

//   return (
//     <>
//       <Box sx={{ py: { xs: 4, sm: 6, md: 8 }, backgroundColor: "#fff" }}>
//         <Container maxWidth="lg">
//           {/* Button */}
//           <Box sx={{ textAlign: "center", mb: 2 }}>
//             <Button
//               variant="contained"
//               sx={{
//                 backgroundColor: "#0284C7",
//                 textTransform: "none",
//                 borderRadius: "20px",
//                 px: 3,
//                 py: 1,
//                 fontWeight: 600,
//                 fontSize: { xs: 14, sm: 16 },
//                 "&:hover": { backgroundColor: "#0369A1" },
//               }}
//             >
//               Why Book With Us
//             </Button>
//           </Box>

//           {/* Title */}
//           <Typography
//             variant={isSmallScreen ? "h5" : "h4"}
//             fontWeight="bold"
//             align="center"
//             gutterBottom
//             sx={{ 
//               color: "#0F172A",
//               px: { xs: 1, sm: 0 }
//             }}
//           >
//             Compelling Reasons to Choose
//           </Typography>

//           {/* Grid Items */}
//           <Grid container spacing={{ xs: 2, sm: 3, md: 4 }} sx={{ mt: { xs: 2, sm: 3, md: 4 } }}>
//             {reasons.map((item, index) => (
//               <Grid item xs={12} md={4} key={index}>
//                 <Box
//                   sx={{
//                     p: { xs: 2, sm: 3 },
//                     textAlign: "center",
//                     borderRight: {
//                       xs: "none",
//                       md: index !== reasons.length - 1 ? "1px dashed #CBD5E1" : "none"
//                     },
//                     borderBottom: {
//                       xs: index !== reasons.length - 1 ? "1px dashed #CBD5E1" : "none",
//                       md: "none"
//                     },
//                     pb: { xs: index !== reasons.length - 1 ? 3 : 0, md: 0 }
//                   }}
//                 >
//                   {item.icon}
//                   <Typography
//                     variant={isSmallScreen ? "subtitle1" : "h6"}
//                     fontWeight="bold"
//                     sx={{ mt: { xs: 1, sm: 2 }, mb: { xs: 1, sm: 1 } }}
//                   >
//                     {item.title}
//                   </Typography>
//                   <Typography
//                     variant="body2"
//                     color="text.secondary"
//                     sx={{ 
//                       maxWidth: "300px", 
//                       mx: "auto",
//                       fontSize: { xs: "0.875rem", sm: "0.9rem" }
//                     }}
//                   >
//                     {item.description}
//                   </Typography>
//                 </Box>
//               </Grid>
//             ))}
//           </Grid>
//         </Container>
//       </Box>
//     </>
//   );
// }













// components/WhyBookWithUs.js
import React from "react";
import { Box, Container, Typography, Button, useTheme, useMediaQuery } from "@mui/material";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import FavoriteIcon from "@mui/icons-material/Favorite";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";

const reasons = [
  {
    icon: <MedicalServicesIcon sx={{ color: "#F97316", fontSize: { xs: 28, sm: 32 } }} />,
    title: "Follow-Up Care",
    description:
      "We ensure continuity of care through regular follow-ups and communication, helping you stay on track with health goals.",
  },
  {
    icon: <FavoriteIcon sx={{ color: "#7C3AED", fontSize: { xs: 28, sm: 32 } }} />,
    title: "Patient-Centered Approach",
    description:
      "We prioritize your comfort and preferences, tailoring our services to meet your individual needs and Care from Our Experts",
  },
  {
    icon: <EventAvailableIcon sx={{ color: "#0284C7", fontSize: { xs: 28, sm: 32 } }} />,
    title: "Convenient Access",
    description:
      "Easily book appointments online or through our dedicated customer service team, with flexible hours to fit your schedule.",
  },
];

export default function BookWithUs() {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const isMediumScreen = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <>
      <Box sx={{ py: { xs: 4, sm: 6, md: 8 }, backgroundColor: "#fff" }}>
        <Container maxWidth="lg">
          {/* Button */}
          <Box sx={{ textAlign: "center", mb: 2 }}>
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#0284C7",
                textTransform: "none",
                borderRadius: "20px",
                px: 3,
                py: 1,
                fontWeight: 600,
                fontSize: { xs: 14, sm: 16 },
                "&:hover": { backgroundColor: "#0369A1" },
              }}
            >
              Why Book With Us
            </Button>
          </Box>

          {/* Title */}
          <Typography
            variant={isSmallScreen ? "h5" : "h4"}
            fontWeight="bold"
            align="center"
            gutterBottom
            sx={{ 
              color: "#0F172A",
              px: { xs: 1, sm: 0 }
            }}
          >
            Compelling Reasons to Choose
          </Typography>

          {/* Flexbox Container */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              justifyContent: "center",
              alignItems: "stretch",
              mt: { xs: 2, sm: 3, md: 4 },
              gap: { xs: 0, md: 4 }
            }}
          >
            {reasons.map((item, index) => (
              <Box
                key={index}
                sx={{
                  flex: { xs: "0 0 auto", md: 1 },
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  p: { xs: 2, sm: 3 },
                  textAlign: "center",
                  borderRight: {
                    xs: "none",
                    md: index !== reasons.length - 1 ? "1px dashed #CBD5E1" : "none"
                  },
                  borderBottom: {
                    xs: index !== reasons.length - 1 ? "1px dashed #CBD5E1" : "none",
                    md: "none"
                  },
                  pb: { xs: index !== reasons.length - 1 ? 3 : 0, md: 0 }
                }}
              >
                {item.icon}
                <Typography
                  variant={isSmallScreen ? "subtitle1" : "h6"}
                  fontWeight="bold"
                  sx={{ mt: { xs: 1, sm: 2 }, mb: { xs: 1, sm: 1 } }}
                >
                  {item.title}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ 
                    maxWidth: "300px", 
                    mx: "auto",
                    fontSize: { xs: "0.875rem", sm: "0.9rem" }
                  }}
                >
                  {item.description}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>
    </>
  );
}