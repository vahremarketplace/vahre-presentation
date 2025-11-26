import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import HowItWorks from "@/components/HowItWorks";
import VendorCTA from "@/components/VendorCTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Categories />
      <HowItWorks />
      <VendorCTA />
      <Footer />
    </div>
  );
};

export default Index;
