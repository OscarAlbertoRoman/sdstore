import { BestSellers } from "@/components/site/home/best-sellers";
import { Benefits } from "@/components/site/home/benefits";
import { FaqSection } from "@/components/site/home/faq-section";
import { FeaturedProducts } from "@/components/site/home/featured-products";
import { FinalCta } from "@/components/site/home/final-cta";
import { Hero } from "@/components/site/home/hero";
import { Testimonials } from "@/components/site/home/testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Benefits />
      <FeaturedProducts />
      <BestSellers />
      <Testimonials />
      <FaqSection />
      <FinalCta />
    </>
  );
}
