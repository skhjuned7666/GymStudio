"use client";

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import DiscoverSection from "@/components/sections/DiscoverSection";
import CategoriesSection from "@/components/sections/CategoriesSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import VideoSection from "@/components/sections/VideoSection";
import ResourcesSection from "@/components/sections/ResourcesSection";
import ArticlesSection from "@/components/sections/ArticlesSection";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className='min-h-screen bg-black text-white'>
      <Navbar />
      <main>
        <HeroSection />
        <DiscoverSection />
        <CategoriesSection />
        <FeaturesSection />
        <VideoSection />
        <ResourcesSection />
        <ArticlesSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
