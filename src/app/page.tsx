import FeaturedSpotlight from "@/components/home/FeaturedSpotlight";
import Hero from "@/components/home/Hero";
import TrustBar from "@/components/home/TrustBar";
import Categories from "@/components/home/Categories";
import FeaturedDeals from "@/components/home/FeaturedDeals";
import HowItWorks from "@/components/home/HowItWorks";
import ConditionGuide from "@/components/home/ConditionGuide";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import BulkBuyers from "@/components/home/BulkBuyers";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import Newsletter from "@/components/home/Newsletter";
import ContactCTA from "@/components/home/ContactCTA";
import FloatingElements from "@/components/home/FloatingElements";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedSpotlight />
      <FeaturedDeals />
      <Categories />
      <TrustBar />
      <HowItWorks />
      <ConditionGuide />
      <WhyChooseUs />
      <BulkBuyers />
      <Testimonials />
      <FAQ />
      <Newsletter />
      <ContactCTA />
      <FloatingElements />
    </>
  );
}
