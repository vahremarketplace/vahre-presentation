import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import vahreLogoImg from "@/assets/vahre-brand-logo.png";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Luxurious event planning"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-vahre-indigo/50" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 md:px-8 py-20">
        <div className="max-w-3xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          {/* Logo */}
          <div className="w-48 md:w-64 lg:w-80 animate-in fade-in duration-1000 delay-200">
            <img
              src={vahreLogoImg}
              alt="Vahre"
              className="w-full h-auto object-contain"
            />
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-primary-foreground leading-tight animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
            Where Culture
            <br />
            Meets Commerce
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-primary-foreground/90 font-body max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
            Connect with exceptional vendors for your most meaningful moments.
            From weddings to cultural celebrations, discover services that
            honor tradition and craft.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-700">
            <Button
              size="lg"
              variant="secondary"
              className="text-lg px-8 py-6 shadow-luxe hover:shadow-medium transition-all hover:scale-105"
              onClick={() => window.location.href = "/auth"}
            >
              Find Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              className="text-lg px-8 py-6 bg-white text-vahre-indigo hover:bg-white/90 border-2 border-white transition-all shadow-luxe"
              onClick={() => window.location.href = "/auth/vendor"}
            >
              Become a Vendor
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-gradient-to-tl from-accent/20 to-transparent blur-3xl pointer-events-none" />
    </section>
  );
};

export default Hero;
