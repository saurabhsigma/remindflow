import { Footer } from "@/components/marketing/footer";
import { Hero } from "@/components/marketing/hero";
import { LandingSections } from "@/components/marketing/landing-sections";
import { Navbar } from "@/components/marketing/navbar";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <LandingSections />
      <Footer />
    </main>
  );
}
