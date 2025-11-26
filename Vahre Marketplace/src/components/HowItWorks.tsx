import { Search, MessageSquare, Shield, Star } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Discover",
    description:
      "Browse curated services and vendors that align with your cultural values and vision.",
  },
  {
    icon: MessageSquare,
    title: "Connect",
    description:
      "Message vendors directly to discuss your needs, negotiate terms, and build relationships.",
  },
  {
    icon: Shield,
    title: "Secure Payment",
    description:
      "Book with confidence using our escrow system that protects both buyers and vendors.",
  },
  {
    icon: Star,
    title: "Review & Share",
    description:
      "Share your experience and help others discover exceptional vendors in the community.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-24 bg-muted/40">
      <div className="container px-4 md:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-6">
            How Vahre Works
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-body">
            A seamless journey from discovery to celebration
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="relative group animate-in fade-in slide-in-from-bottom-4"
                style={{
                  animationDelay: `${index * 150}ms`,
                  animationDuration: "700ms",
                }}
              >
                {/* Connector Line (hidden on mobile and last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-0.5 bg-gradient-to-r from-vahre-blue/40 to-vahre-indigo/40" />
                )}

                <div className="relative bg-card p-8 rounded-2xl shadow-soft hover:shadow-medium transition-all duration-500 border border-border/50">
                  {/* Number Badge */}
                  <div className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-gradient-to-br from-vahre-blue to-vahre-indigo flex items-center justify-center text-white font-display font-bold text-lg shadow-medium">
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-vahre-indigo/10 to-vahre-blue/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                    <Icon className="w-8 h-8 text-vahre-indigo" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-display font-bold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-base text-muted-foreground font-body leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
