import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Problem } from "@/components/problem";
import { Features } from "@/components/features";
import { BuiltFor } from "@/components/built-for";
import { Pricing } from "@/components/pricing";
import { Founder } from "@/components/founder";
import { Faq } from "@/components/faq";
import { FinalCta } from "@/components/final-cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Features />
        <BuiltFor />
        <Pricing />
        <Founder />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
