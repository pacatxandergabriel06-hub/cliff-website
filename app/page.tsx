import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Background from "@/components/Background";
import Definition from "@/components/Definition";
import Values from "@/components/Values";
import ProductShowcase from "@/components/ProductShowcase";
import TechSpecs from "@/components/TechSpecs";
import Team from "@/components/Team";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-base-950">
      <Header />
      <Hero />
      <Background />
      <Definition />
      <Values />
      <ProductShowcase />
      <TechSpecs />
      <Team />
      <Footer />
    </main>
  );
}
