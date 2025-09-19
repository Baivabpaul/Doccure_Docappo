
import { useState, useEffect } from "react";
import { useRef } from "react";
import Image from "next/image";
import {
  Box,
  Container,
  Card,
  Button,
  useTheme,
  useMediaQuery,
  IconButton,
  Typography,
  Fade
} from "@mui/material";
import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";

const features = [
  { img: "/images/clinic-1.png", title: "Surgery" },
  { img: "/images/clinic-2.png", title: "Equipment" },
  { img: "/images/clinic-3.png", title: "Emergency Ward" },
  { img: "/images/clinic-4.png", title: "Consultation" },
  { img: "/images/clinic-5.png", title: "Operation Theatre" },
];

const FeaturesSection = () => {
  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.down("sm"));
  const isSm = useMediaQuery(theme.breakpoints.down("md"));
  const isMd = useMediaQuery(theme.breakpoints.down("lg"));
  
  const [visibleCount, setVisibleCount] = useState(4);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const autoPlayRef = useRef(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    if (isXs) {
      setVisibleCount(1);
    } else if (isSm) {
      setVisibleCount(2);
    } else if (isMd) {
      setVisibleCount(3);
    } else {
      setVisibleCount(4);
    }
  }, [isXs, isSm, isMd]);

  const handleNext = () => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    setCurrentIndex(prev => 
      prev >= features.length - visibleCount ? 0 : prev + 1
    );
    
    setTimeout(() => setIsTransitioning(false), 300);
  };

  const handlePrev = () => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    setCurrentIndex(prev => 
      prev <= 0 ? features.length - visibleCount : prev - 1
    );
    
    setTimeout(() => setIsTransitioning(false), 300);
  };

  const handleDotClick = (index) => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    setCurrentIndex(index);
    setTimeout(() => setIsTransitioning(false), 300);
  };

  // Touch handling for mobile swipe
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;

    const difference = touchStartX.current - touchEndX.current;
    if (Math.abs(difference) > 50) { // Minimum swipe distance
      if (difference > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }

    // Reset values
    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  useEffect(() => {
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);

    autoPlayRef.current = setInterval(() => {
      handleNext();
    }, 4000); // Slower autoplay for better UX

    return () => clearInterval(autoPlayRef.current);
  }, [visibleCount, isTransitioning]);

  // Calculate which items to display
  const visibleFeatures = features.slice(
    currentIndex, 
    currentIndex + visibleCount
  );
  
  // If we're at the end and need to wrap around
  if (visibleFeatures.length < visibleCount) {
    visibleFeatures.push(...features.slice(0, visibleCount - visibleFeatures.length));
  }

  return (
    <Box
      sx={{
        background:
          "linear-gradient(135deg, #0b0a3bff 0%, #275cbdff 50%, #99eee7ff 100%)",
        py: { xs: 6, md: 10 },
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Container>
        {/* Section Title */}
        <Box sx={{ textAlign: "center", mb: { xs: 3, md: 5 } }}>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#07143bff",
              textTransform: "none",
              borderRadius: "20px",
              px: { xs: 2, md: 4 },
              py: { xs: 0.5, md: 1.2 },
              fontWeight: 600,
              fontSize: { xs: 14, md: 17 },
              "&:hover": { backgroundColor: "#0335a1ff" },
              mb: 2
            }}
          >
            Available Features
          </Button>
          <Typography 
            variant="h3" 
            sx={{ 
              color: "white", 
              fontWeight: "bold",
              fontSize: { xs: "1.8rem", md: "2.5rem" },
              mb: 1
            }}
          >
            Our Modern Facilities
          </Typography>
          <Typography 
            variant="body1" 
            sx={{ 
              color: "rgba(255, 255, 255, 0.8)",
              maxWidth: "600px",
              margin: "0 auto"
            }}
          >
            Experience healthcare with state-of-the-art technology and comfortable environments designed for your well-being.
          </Typography>
        </Box>

        {/* Carousel Container */}
        <Box 
          sx={{ 
            position: "relative",
            padding: { xs: "0 10px", sm: "0 15px", md: "0 20px" }
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Navigation Arrows */}
          <IconButton 
            onClick={handlePrev}
            sx={{ 
              color: "white", 
              position: "absolute",
              left: { xs: -10, sm: -15, md: -20 },
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 10,
              display: { xs: "none", sm: "flex" }
            }}
          >
            <ArrowBackIos />
          </IconButton>
          
          <IconButton 
            onClick={handleNext}
            sx={{ 
              color: "white", 
              position: "absolute",
              right: { xs: -10, sm: -15, md: -20 },
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 10,
              display: { xs: "none", sm: "flex" }
            }}
          >
            <ArrowForwardIos />
          </IconButton>

          {/* Features Carousel */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "stretch",
              gap: { xs: 2, sm: 3, md: 4 },
              flexWrap: "nowrap",
              overflow: "hidden",
              pb: 2,
            }}
          >
            {visibleFeatures.map((item, index) => (
              <Fade in={!isTransitioning} key={index} timeout={500}>
                <Box
                  sx={{
                    flex: `0 0 calc(${100 / visibleCount}% - ${(24 * (visibleCount - 1)) / visibleCount}px)`,
                    minWidth: { xs: "85%", sm: "45%", md: "30%", lg: "22%" },
                    transition: "transform 0.3s ease-in-out, opacity 0.3s ease-in-out",
                    opacity: isTransitioning ? 0.7 : 1,
                    "&:hover": {
                      transform: "translateY(-8px)",
                    },
                  }}
                >
                  <Card
                    sx={{
                      borderRadius: 3,
                      overflow: "hidden",
                      boxShadow: "0 10px 30px rgba(0, 0, 0, 0.2)",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      transition: "box-shadow 0.3s ease",
                      "&:hover": {
                        boxShadow: "0 15px 35px rgba(0, 0, 0, 0.3)",
                      }
                    }}
                  >
                    <Box sx={{ 
                      position: "relative", 
                      width: "100%", 
                      flexGrow: 1,
                      overflow: "hidden"
                    }}>
                      <Image
                        src={item.img}
                        alt={item.title}
                        width={500}
                        height={300}
                        style={{
                          objectFit: "cover",
                          width: "100%",
                          height: isXs ? "200px" : "250px",
                          transition: "transform 0.5s ease",
                        }}
                        unoptimized={true}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = "scale(1.05)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = "scale(1)";
                        }}
                      />
                      <Box
                        sx={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          background: "linear-gradient(to bottom, transparent 0%, transparent 60%, rgba(7, 20, 59, 0.8) 100%)"
                        }}
                      />
                    </Box>
                    <Box 
                      sx={{ 
                        p: 3, 
                        backgroundColor: "#07143bff",
                        textAlign: "center"
                      }}
                    >
                      <Typography 
                        variant="h6" 
                        sx={{ 
                          color: "white", 
                          fontWeight: "bold",
                          fontSize: { xs: "1rem", sm: "1.1rem" },
                          mb: 1
                        }}
                      >
                        {item.title}
                      </Typography>
                      <Typography 
                        variant="body2" 
                        sx={{ 
                          color: "rgba(255, 255, 255, 0.7)",
                          fontSize: "0.8rem"
                        }}
                      >
                        Modern facilities equipped with latest technology
                      </Typography>
                    </Box>
                  </Card>
                </Box>
              </Fade>
            ))}
          </Box>
        </Box>

        {/* Dots Indicator */}
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          {Array.from({ length: Math.ceil(features.length / visibleCount) }).map((_, index) => (
            <Box
              key={index}
              onClick={() => handleDotClick(index * visibleCount)}
              sx={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                mx: 0.5,
                backgroundColor: index === Math.floor(currentIndex / visibleCount) ? "white" : "rgba(255, 255, 255, 0.3)",
                cursor: "pointer",
                transition: "all 0.3s ease",
                "&:hover": {
                  backgroundColor: "white",
                  transform: "scale(1.2)"
                },
              }}
            />
          ))}
        </Box>

        {/* Mobile navigation buttons */}
        <Box sx={{ 
          display: { xs: "flex", sm: "none" }, 
          justifyContent: "center", 
          mt: 3,
          gap: 2
        }}>
          <IconButton 
            onClick={handlePrev}
            sx={{ 
              color: "white", 
              backgroundColor: "rgba(7, 20, 59, 0.8)",
              "&:hover": { backgroundColor: "#0335a1ff" }
            }}
          >
            <ArrowBackIos />
          </IconButton>
          
          <IconButton 
            onClick={handleNext}
            sx={{ 
              color: "white", 
              backgroundColor: "rgba(7, 20, 59, 0.8)",
              "&:hover": { backgroundColor: "#0335a1ff" }
            }}
          >
            <ArrowForwardIos />
          </IconButton>
        </Box>
      </Container>
    </Box>
  );
};

export default FeaturesSection;









