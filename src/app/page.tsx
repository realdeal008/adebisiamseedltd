"use client";
import React from "react";
import Header from "@/component/header";
import Hero from "@/component/hero";
import Services from "@/component/service";
import PortfolioSection from "@/component/portfolio";
import AboutSection from "@/component/about";

export default function Home() {
  return (
    <>
    <div className="custom-container">
      <Header />
      <Hero/>
      <Services/>
      <PortfolioSection/>
      <AboutSection/>
      {/* <ContactSection/> */}
      {/* <Footer/> */}
    </div>
    </>
  );
}

