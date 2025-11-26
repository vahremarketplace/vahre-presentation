import vahreLogoImg from "@/assets/vahre-brand-logo.png";
import { Instagram, Facebook, Twitter } from "lucide-react";

const footerLinks = {
  marketplace: {
    title: "Marketplace",
    links: ["Browse Services", "Weddings", "Events", "Creative", "Home Services"],
  },
  vendors: {
    title: "For Vendors",
    links: ["Become a Vendor", "Vendor Dashboard", "Pricing", "Success Stories"],
  },
  company: {
    title: "Company",
    links: ["About Us", "Our Story", "Careers", "Press"],
  },
  support: {
    title: "Support",
    links: ["Help Center", "Safety", "Terms of Service", "Privacy Policy"],
  },
};

const Footer = () => {
  return (
    <footer className="bg-vahre-indigo text-white py-16">
      <div className="container px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <img
              src={vahreLogoImg}
              alt="Vahre"
              className="w-16 h-16 mb-6"
            />
            <p className="text-white/80 font-body text-base mb-6 max-w-xs">
              Where culture meets commerce. Connect with exceptional vendors for
              your most meaningful moments.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([key, section]) => (
            <div key={key}>
              <h3 className="font-display font-bold text-lg mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-white/70 hover:text-white font-body transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 font-body text-sm">
              © 2025 Vahre. All rights reserved.
            </p>
            <p className="text-white/60 font-body text-sm">
              Made with care for community and culture
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
