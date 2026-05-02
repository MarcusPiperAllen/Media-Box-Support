import { motion } from "framer-motion";
import { PackageSearch, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import mediaBoxImage from "@assets/media-box-hero.png";

const features = [
  "Reliable, high-quality media box hardware",
  "Expert recommendations based on your TV and needs",
  "In-home connection to your TV and Wi-Fi included",
  "Full walkthrough of the remote and menus",
  "Ongoing customer support after purchase",
];

function scrollToContact() {
  const element = document.querySelector("#contact");
  if (element) {
    const offset = 100;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = element.getBoundingClientRect().top;
    window.scrollTo({ top: elementRect - bodyRect - offset, behavior: "smooth" });
  }
}

export default function Devices() {
  return (
    <section
      id="devices"
      className="relative py-20 md:py-32 overflow-hidden text-white"
      style={{
        background:
          "radial-gradient(ellipse at top left, #4c1d95 0%, transparent 50%), linear-gradient(135deg, #0f0a1f 0%, #1e1b4b 50%, #0f0a1f 100%)",
      }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-purple-600/20 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/40 to-cyan-400/30 blur-3xl rounded-full" />
              <img
                src={mediaBoxImage}
                alt="Home entertainment media box device"
                className="relative z-10 w-full h-full object-contain drop-shadow-2xl"
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold mb-6 uppercase tracking-wider">
              <PackageSearch size={14} />
              Devices We Sell & Set Up
            </div>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-black mb-6 tracking-tight leading-tight"
              style={{ fontFamily: "'Space Grotesk', 'Inter', sans-serif" }}
            >
              The Right{" "}
              <span className="bg-gradient-to-r from-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                Media Box
              </span>{" "}
              For Your Home
            </h2>
            <p className="text-lg text-white/75 mb-8 leading-relaxed">
              We sell reliable home entertainment media box devices and include complete setup guidance with every purchase. You won't be left to figure it out alone.
            </p>

            <ul className="space-y-3 mb-9">
              {features.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  className="flex items-start gap-3"
                >
                  <div className="mt-0.5 w-6 h-6 rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-600 flex items-center justify-center shrink-0 shadow-md shadow-fuchsia-500/30">
                    <Check size={14} strokeWidth={3} className="text-white" />
                  </div>
                  <span className="text-white/90 font-medium">{item}</span>
                </motion.li>
              ))}
            </ul>

            <Button
              onClick={scrollToContact}
              className="bg-gradient-to-r from-fuchsia-600 to-purple-700 hover:from-fuchsia-500 hover:to-purple-600 text-white rounded-full px-8 h-13 font-bold shadow-lg shadow-fuchsia-600/40 group"
              size="lg"
              data-testid="button-devices-cta"
            >
              Ask About Devices
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
