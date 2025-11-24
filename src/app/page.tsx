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
import InfiniteMovingCardsDemo from "@/components/infinite-moving-cards-demo";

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
        <InfiniteMovingCardsDemo />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
