"use client";
import Sidebar from "../components/Sidebar";
import TopNav from "../components/TopNav";
import Hero from "../components/Hero";
import FeatureCards from "../components/FeatureCards";
import { TrustBar } from "../components/FooterSection";
import { Box } from "@mui/material";

export default function LandingPage() {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh", background: "transparent" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, ml: "260px", background: "transparent" }}>
        <TopNav />
        <Box component="main">
          <Hero />
          <FeatureCards />
          <TrustBar />

        </Box>
      </Box>
    </Box>
  );
}
