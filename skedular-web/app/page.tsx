import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import DemoSection from "@/components/DemoSection";
import FeaturesSection from "@/components/FeaturesSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-zinc-900">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <DemoSection />
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  );
}
