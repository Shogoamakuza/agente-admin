import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { BentoProducts } from "@/components/bento-products";
import { VerifyFirst } from "@/components/verify-first";
import { ComplianceHub } from "@/components/compliance-hub";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <BentoProducts />
      <VerifyFirst />
      <ComplianceHub />
      <CTASection />
      <Footer />
    </main>
  );
}
