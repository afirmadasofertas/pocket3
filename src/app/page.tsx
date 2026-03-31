import Hero from "@/components/sections/Hero";
import BentoGrid from "@/components/sections/BentoGrid";
import ProductBuy from "@/components/sections/ProductBuy";
import InTheBox from "@/components/sections/InTheBox";
import FAQ from "@/components/sections/FAQ";
import Footer from "@/components/sections/Footer";
export default function Home() {
  return (
    <main style={{ background: "#0a0a0a" }}>
      <Hero />
      <BentoGrid />
      <ProductBuy />
      <InTheBox />
      <FAQ />
      <Footer />
    </main>
  );
}
