import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, ShieldCheck, Wifi, Tv2 } from "lucide-react";
import mediaBoxImage from "@assets/media-box-hero.png";

function scrollToContact() {
  const element = document.querySelector("#contact");
  if (element) {
    const offset = 100;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = element.getBoundingClientRect().top;
    window.scrollTo({ top: elementRect - bodyRect - offset, behavior: "smooth" });
  }
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative pt-36 lg:pt-40 pb-20 md:pb-32 overflow-hidden text-white"
      style={{
        background:
          "radial-gradient(ellipse at top right, #6b21a8 0%, transparent 55%), radial-gradient(ellipse at bottom left, #1e1b4b 0%, transparent 60%), linear-gradient(135deg, #1a0b2e 0%, #2d1b4e 50%, #1e1b4b 100%)",
      }}
    >
      {/* Animated grid background */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
        }}
      />

      {/* Glowing orbs */}
      <div className="absolute top-1/4 -right-32 w-[500px] h-[500px] rounded-full bg-fuchsia-600/30 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 -left-32 w-[400px] h-[400px] rounded-full bg-cyan-500/20 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-bold mb-6 tracking-wider uppercase">
              <span className="flex h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_2px_rgba(34,211,238,0.7)]" />
              San Antonio's Trusted Tech Helper
            </div>

            <h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] mb-6 tracking-tight"
              style={{ fontFamily: "'Space Grotesk', 'Inter', sans-serif" }}
              data-testid="text-hero-headline"
            >
              Simple TV Box Setup &{" "}
              <span className="bg-gradient-to-r from-fuchsia-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                Home Entertainment
              </span>{" "}
              Support
            </h1>

            <p className="text-base md:text-lg text-white/75 mb-8 leading-relaxed max-w-xl">
              Get help choosing, connecting, and understanding your media box so your TV setup works smoothly. Local, friendly, and patient — no jargon, just clear help.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button
                onClick={scrollToContact}
                size="lg"
                className="bg-gradient-to-r from-fuchsia-600 to-purple-700 hover:from-fuchsia-500 hover:to-purple-600 text-white text-base rounded-full px-8 h-14 font-bold shadow-lg shadow-fuchsia-600/40 group"
                data-testid="button-hero-cta"
              >
                Request Setup Help
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <a
                href="tel:2106932352"
                className="inline-flex items-center justify-center gap-2 h-14 px-7 rounded-full border border-white/25 hover:border-white/50 hover:bg-white/5 text-white font-semibold transition-all"
                data-testid="button-hero-call"
              >
                <Phone size={18} />
                210-693-2352
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/70">
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-cyan-400" />
                <span>In-home setup</span>
              </div>
              <div className="flex items-center gap-2">
                <Wifi size={16} className="text-cyan-400" />
                <span>Wi-Fi configured</span>
              </div>
              <div className="flex items-center gap-2">
                <Tv2 size={16} className="text-cyan-400" />
                <span>Walkthrough included</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Product Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-square max-w-xl mx-auto">
              {/* Glow behind product */}
              <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/40 via-purple-500/30 to-cyan-400/30 blur-3xl rounded-full" />

              {/* Floating feature pills */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="absolute top-8 left-0 z-20 hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-wider"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-400" />
                4K Ready
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute top-1/2 right-0 z-20 hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-wider"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                Setup Included
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute bottom-12 left-8 z-20 hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-wider"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                In-Home Service
              </motion.div>

              <motion.img
                src={mediaBoxImage}
                alt="Premium home entertainment media box"
                className="relative z-10 w-full h-full object-contain drop-shadow-2xl"
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                data-testid="img-hero-product"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
