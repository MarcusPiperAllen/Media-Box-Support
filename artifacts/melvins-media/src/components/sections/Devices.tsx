import { motion } from "framer-motion";
import { PackageSearch, ArrowRight, TvMinimal } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Devices() {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      window.scrollTo({ top: elementPosition - offset, behavior: "smooth" });
    }
  };

  return (
    <section id="devices" className="py-20 md:py-32 bg-muted/50 border-y border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
              <PackageSearch size={16} />
              Device Sales & Guidance
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-foreground tracking-tight">
              The Right Box For Your TV
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Not sure which media box is right for you? We sell reliable, high-quality home entertainment media box devices. But we don't just sell you a box—we include complete setup guidance with every purchase.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                "Expert recommendations based on your needs",
                "High-quality, reliable media box hardware",
                "In-home connection to your TV and Wi-Fi included",
                "Full walkthrough of the remote and menus"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                    <div className="w-2 h-2 rounded-full bg-accent"></div>
                  </div>
                  <span className="text-foreground font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <Button 
              onClick={scrollToContact}
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 h-12"
            >
              Ask About Devices
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square max-w-md mx-auto relative">
              {/* Abstract device representation */}
              <div className="absolute inset-0 bg-primary rounded-3xl rotate-3 opacity-10"></div>
              <div className="absolute inset-0 bg-card rounded-3xl border border-border shadow-xl p-8 flex flex-col justify-between">
                <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
                  <TvMinimal className="w-8 h-8 text-primary" />
                </div>
                <div className="space-y-4">
                  <div className="h-4 w-1/3 bg-muted rounded-full"></div>
                  <div className="h-2 w-3/4 bg-muted rounded-full"></div>
                  <div className="h-2 w-2/3 bg-muted rounded-full"></div>
                </div>
                <div className="mt-8 p-4 rounded-xl bg-accent/10 border border-accent/20">
                  <p className="text-accent-foreground/90 font-medium text-sm">
                    "Melvin brought the perfect box for my older TV and had it running in 20 minutes."
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
