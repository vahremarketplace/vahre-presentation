import { Card, CardContent } from "@/components/ui/card";
import weddingsImg from "@/assets/category-weddings.jpg";
import eventsImg from "@/assets/category-events.jpg";
import creativeImg from "@/assets/category-creative.jpg";
import homeImg from "@/assets/category-home.jpg";

const categories = [
  {
    title: "Weddings & Celebrations",
    description: "Your perfect day, crafted with care",
    image: weddingsImg,
    color: "from-vahre-indigo to-vahre-indigo/80",
  },
  {
    title: "Cultural Events",
    description: "Honor tradition with authentic experiences",
    image: eventsImg,
    color: "from-accent to-accent/80",
  },
  {
    title: "Creative Services",
    description: "Artisans bringing your vision to life",
    image: creativeImg,
    color: "from-vahre-indigo/90 to-vahre-indigo/70",
  },
  {
    title: "Home & Lifestyle",
    description: "Trusted professionals for your space",
    image: homeImg,
    color: "from-accent/90 to-accent/70",
  },
];

const Categories = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container px-4 md:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-6">
            Explore Our
            <br />
            Marketplace
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-body">
            Discover curated services across categories that matter most to you
            and your community.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <Card
              key={category.title}
              className="group overflow-hidden border-0 shadow-soft hover:shadow-luxe transition-all duration-500 cursor-pointer animate-in fade-in slide-in-from-bottom-4"
              style={{
                animationDelay: `${index * 150}ms`,
                animationDuration: "700ms",
              }}
            >
              <CardContent className="p-0 relative h-80 lg:h-96">
                {/* Image */}
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-60 group-hover:opacity-70 transition-opacity duration-500`}
                  />
                </div>

                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <h3 className="text-3xl lg:text-4xl font-display font-bold text-white mb-2 transform transition-transform duration-500 group-hover:translate-y-[-4px]">
                    {category.title}
                  </h3>
                  <p className="text-lg text-white/90 font-body">
                    {category.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
