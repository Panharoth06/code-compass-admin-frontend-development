"use client";

import { useState, useEffect } from "react";
import Head from "next/head";
import HeroSection from "./HeroSection";
import CodeDesignSection from "./CodeDesignSection";
import MissionSection from "./MissionSection";
import TeamSection from "./TeamSection";
import CTASection from "./CTASection";

export default function AboutUs() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Detect system dark mode
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      setIsDarkMode(dark);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:bg-gradient-to-br dark:from-black dark:via-slate-900 dark:to-black">
      <Head>
        <title>CodeCompass - About Us</title>
        <meta
          name="description"
          content="Navigate your coding journey with CodeCompass - Meet our team and learn about our mission"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <HeroSection />
      <CodeDesignSection />
      <MissionSection />
      <TeamSection />
      <CTASection />
    </div>
  );
}