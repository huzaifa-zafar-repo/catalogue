import Header from "../component/layout/head";
import Hero from "../component/layout/home/hero";
import BenefitsBar from "../component/home/BenefitsBar";
import PopularCategories from "../component/home/PopularCategories";
import BestSellingBooks from "../component/home/BestSellingBooks";
import SpecialOffer from "../component/home/SpecialOffer";
import WhyChooseYBJ from "../component/home/WhyChooseYBJ";
import Footer from "../component/layout/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col font-sans text-neutral-900">
      <Header />
      <main className="flex-1 w-full">
        <Hero />
        <div className="relative w-full overflow-hidden">
          {/* Fixed background image */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed pointer-events-none"
            style={{
              backgroundImage: "url('/assets/bg.jpeg')",
              backgroundAttachment: "fixed",
            }}
          />
          {/* White overlay to dull/soften background image brightness */}
          <div className="absolute inset-0 bg-white/92 pointer-events-none" />

          {/* Sections content */}
          <div className="relative z-10">
            <BenefitsBar />
            <PopularCategories />
            <BestSellingBooks />
            <SpecialOffer />
            <WhyChooseYBJ />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
