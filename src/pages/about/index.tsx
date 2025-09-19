import React from "react";
import { Box } from "@mui/material";
import Header from "../../layout/header/header";
import Footer from "../../layout/footer/footer";
import dynamic from "next/dynamic";


const HeroSection = dynamic(() => import("../../components/aboutsectionparts/hero"), {
  loading: () => <p style={{ textAlign: "center" }}>Loading Hero......</p>,
});
const AboutSection = dynamic(() => import("../../components/aboutsectionparts/about"), {
  loading: () => <p style={{ textAlign: "center" }}>Loading About.......</p>,
});
const ValuesSection = dynamic(() => import("../../components/aboutsectionparts/value"), {
  loading: () => <p style={{ textAlign: "center" }}>Loading Values.....</p>,
});
const TeamSection = dynamic(() => import("../../components/aboutsectionparts/team"), {
  loading: () => <p style={{ textAlign: "center" }}>Loading Team......</p>,
});


const AboutUsPage = () => {
  return (
    <>
      <Header />
      <Box component="main">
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
