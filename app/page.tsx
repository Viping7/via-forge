'use client'
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { FeaturedTool } from "@/components/FeaturedTool";
import { AISection } from "@/components/AISection";
import { DevSection } from "@/components/DevSection";
import { DesignSection } from "@/components/DesignSection";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground selection:bg-accent selection:text-white">
      <div className="bg-blobs">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <div className="section-gradient-purple">
          <Services />
        </div>
        <div className="section-gradient-pink">
          <FeaturedTool />
        </div>
        <div className="section-gradient-red">
          <AISection />
        </div>
        <div className="section-gradient-purple">
          <DevSection />
        </div>
        <div className="section-gradient-pink">
          <DesignSection />
        </div>
        <div className="section-gradient-red">
          <About />
        </div>
        <div className="section-gradient-purple border-t border-white/5">
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
}
