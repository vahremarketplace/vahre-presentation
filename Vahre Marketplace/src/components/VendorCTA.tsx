import { Button } from "@/components/ui/button";
import { TrendingUp, Users, Award } from "lucide-react";

const features = [
  {
    icon: TrendingUp,
    text: "Grow your business with qualified leads",
  },
  {
    icon: Users,
    text: "Connect with your ideal clients",
  },
  {
    icon: Award,
    text: "Showcase your expertise and portfolio",
  },
];

const VendorCTA = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-vahre-indigo via-vahre-indigo/95 to-vahre-indigo/90 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-vahre-blue/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-accent/10 rounded-full blur-3xl" />

      <div className="container px-4 md:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className="mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
              Join Our Vendor
              <br />
              Community
            </h2>
            <p className="text-xl md:text-2xl text-white/90 font-body max-w-2xl mx-auto">
              Be part of a marketplace that values craftsmanship, culture, and
              authentic connections.
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.text}
                  className="flex flex-col items-center text-center p-6 animate-in fade-in slide-in-from-bottom-4"
                  style={{
                    animationDelay: `${index * 150}ms`,
                    animationDuration: "700ms",
                  }}
                >
                  <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <p className="text-lg text-white/90 font-body">
                    {feature.text}
                  </p>
                </div>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
            <Button
              size="lg"
              variant="secondary"
              className="text-lg px-10 py-6 shadow-luxe hover:shadow-medium hover:scale-105 transition-all"
              onClick={() => window.location.href = "/auth/vendor"}
            >
              Start Selling on Vahre
            </Button>
            <p className="mt-4 text-sm text-white/70 font-body">
              No setup fees • Verified vendors only • Secure payments
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VendorCTA;
