import { Tv, Mail, Phone, MapPin } from "lucide-react";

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
    window.scrollTo({ top: elementRect - bodyRect - offset, behavior: "smooth" });
  }
}

export default function Footer() {
  return (
    <footer
      className="relative text-white border-t border-white/10"
      style={{
        background: "linear-gradient(180deg, #0f0a1f 0%, #1a0b2e 100%)",
      }}
    >
      <div className="container mx-auto px-4 md:px-6 py-14">
        <div className="grid md:grid-cols-12 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-fuchsia-500 to-purple-700 flex items-center justify-center text-white shadow-md shadow-purple-500/30">
                <Tv size={22} strokeWidth={2.5} />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-lg leading-none">Melvin's Media</span>
                <span className="text-xs font-semibold text-fuchsia-400 tracking-widest uppercase mt-0.5">
                  Box Setup
                </span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm mb-5">
              Local home entertainment device sales and setup support in San Antonio, TX. Friendly, patient, and knowledgeable help for your TV box.
            </p>
          </div>

          {/* Nav */}
          <div className="md:col-span-3">
            <h4 className="font-bold text-xs uppercase tracking-widest mb-5 text-white/40">
              Navigation
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-white/70 hover:text-fuchsia-300 text-sm font-medium transition-colors"
                    data-testid={`footer-link-${link.name.toLowerCase().replace(" ", "-")}`}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h4 className="font-bold text-xs uppercase tracking-widest mb-5 text-white/40">
              Get In Touch
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:help@gmail.com"
                  className="flex items-center gap-3 text-white/70 hover:text-fuchsia-300 transition-colors group"
                  data-testid="footer-link-email"
                >
                  <div className="w-9 h-9 rounded-lg bg-white/5 group-hover:bg-fuchsia-500/20 border border-white/10 group-hover:border-fuchsia-400/40 flex items-center justify-center transition-all">
                    <Mail size={15} />
                  </div>
                  <span className="text-sm font-medium">help@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:2106932352"
                  className="flex items-center gap-3 text-white/70 hover:text-cyan-300 transition-colors group"
                  data-testid="footer-link-phone"
                >
                  <div className="w-9 h-9 rounded-lg bg-white/5 group-hover:bg-cyan-500/20 border border-white/10 group-hover:border-cyan-400/40 flex items-center justify-center transition-all">
                    <Phone size={15} />
                  </div>
                  <span className="text-sm font-medium">210-693-2352</span>
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/70">
                <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                  <MapPin size={15} />
                </div>
                <span className="text-sm font-medium">San Antonio, TX</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>&copy; {new Date().getFullYear()} Melvin's Media Box Setup. All rights reserved.</p>
          <p>Local Service · San Antonio, TX</p>
        </div>
      </div>
    </footer>
  );
}
