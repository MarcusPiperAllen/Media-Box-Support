import { Tv, Mail, Phone } from "lucide-react";

const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Devices", href: "#devices" },
  { name: "Services", href: "#services" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
];

function scrollTo(id: string) {
  const element = document.querySelector(id);
  if (element) {
    const offset = 80;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = element.getBoundingClientRect().top;
    const offsetPosition = elementRect - bodyRect - offset;
    window.scrollTo({ top: offsetPosition, behavior: "smooth" });
  }
}

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground border-t border-primary-foreground/10">
      <div className="container mx-auto px-4 md:px-6 py-14">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-accent-foreground">
                <Tv size={22} strokeWidth={2.5} />
              </div>
              <span className="font-bold text-xl">Melvin's Setup</span>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-xs">
              Local home entertainment device setup and support in San Antonio, TX. Friendly, patient, and knowledgeable help for your TV box.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-5 text-primary-foreground/50">
              Navigation
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-primary-foreground/70 hover:text-accent text-sm transition-colors"
                    data-testid={`footer-link-${link.name.toLowerCase()}`}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-5 text-primary-foreground/50">
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:help@gmail.com"
                  className="flex items-center gap-3 text-primary-foreground/70 hover:text-accent transition-colors group"
                  data-testid="footer-link-email"
                >
                  <Mail size={16} className="shrink-0" />
                  <span className="text-sm">help@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:2106932352"
                  className="flex items-center gap-3 text-primary-foreground/70 hover:text-accent transition-colors group"
                  data-testid="footer-link-phone"
                >
                  <Phone size={16} className="shrink-0" />
                  <span className="text-sm">210-693-2352</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-primary-foreground/40">
          <p>&copy; {new Date().getFullYear()} Melvin's Media Box Setup. All rights reserved.</p>
          <p>San Antonio, TX</p>
        </div>
      </div>
    </footer>
  );
}
