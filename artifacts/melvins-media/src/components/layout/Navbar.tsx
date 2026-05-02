import { useState, useEffect } from "react";
import { Menu, X, Tv, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Devices", href: "#devices" },
  { name: "Setup Support", href: "#services" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
];

function scrollTo(id: string) {
  const element = document.querySelector(id);
  if (element) {
    const offset = 100;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = element.getBoundingClientRect().top;
    const offsetPosition = elementRect - bodyRect - offset;
    window.scrollTo({ top: offsetPosition, behavior: "smooth" });
  }
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (href: string) => {
    setMobileMenuOpen(false);
    scrollTo(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Promo Banner */}
      <div className="bg-gradient-to-r from-fuchsia-600 via-purple-600 to-violet-700 text-white text-center py-2 px-4 text-sm font-semibold">
        <span className="inline-flex items-center gap-2">
          <Truck size={16} />
          <span>Local in-home setup available across San Antonio — Call 210-693-2352</span>
        </span>
      </div>

      {/* Main Nav */}
      <div
        className={`transition-all duration-300 border-b ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md border-border shadow-sm py-3"
            : "bg-white border-transparent py-4"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <button
            onClick={() => handleClick("#hero")}
            className="flex items-center gap-2.5 group focus:outline-none"
            data-testid="link-logo"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-fuchsia-500 to-purple-700 flex items-center justify-center text-white shadow-md shadow-purple-500/30 group-hover:scale-105 transition-transform">
              <Tv size={22} strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-foreground leading-none">
                Melvin's Media
              </span>
              <span className="text-[10px] sm:text-xs font-semibold text-purple-600 tracking-widest uppercase mt-0.5">
                Box Setup
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => handleClick(link.href)}
                    className="text-sm font-semibold text-foreground/80 hover:text-purple-600 transition-colors"
                    data-testid={`nav-link-${link.name.toLowerCase().replace(" ", "-")}`}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
            <Button
              onClick={() => handleClick("#contact")}
              className="bg-gradient-to-r from-fuchsia-600 to-purple-700 hover:from-fuchsia-500 hover:to-purple-600 text-white font-bold rounded-full px-6 h-11 shadow-md shadow-purple-500/30"
              data-testid="button-nav-cta"
            >
              Request Setup Help
            </Button>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-border shadow-xl py-4 px-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.name}
                onClick={() => handleClick(link.href)}
                className="text-left py-3 px-2 text-base font-semibold text-foreground hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                data-testid={`mobile-nav-link-${link.name.toLowerCase().replace(" ", "-")}`}
              >
                {link.name}
              </button>
            ))}
            <Button
              onClick={() => handleClick("#contact")}
              className="w-full mt-3 h-12 rounded-full bg-gradient-to-r from-fuchsia-600 to-purple-700 text-white font-bold"
            >
              Request Setup Help
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
