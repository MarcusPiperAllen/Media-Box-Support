import { motion } from "framer-motion";
import { PackageSearch, ArrowRight, Check, Truck, ShieldCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import mediaBoxImage from "@assets/media-box-hero.png";

const features = [
  "Reliable, high-quality media box hardware",
  "Expert recommendations based on your TV and needs",
  "In-home connection to your TV and Wi-Fi included",
  "Full walkthrough of the remote and menus",
  "Ongoing customer support after purchase",
];

const products = [
  {
    name: "Essential Box",
    tagline: "Great for everyday TV use",
    badge: "Setup Included",
    badgeColor: "bg-emerald-500",
    bullets: ["HD streaming ready", "In-home Wi-Fi setup", "Remote walkthrough"],
  },
  {
    name: "Plus Box",
    tagline: "More power for bigger setups",
    badge: "Most Popular",
    badgeColor: "bg-fuchsia-600",
    bullets: ["4K Ultra HD ready", "Faster performance", "Priority support"],
  },
  {
    name: "Max Box",
    tagline: "Top-tier home entertainment",
    badge: "Premium",
    badgeColor: "bg-purple-700",
    bullets: ["4K HDR + dual antennas", "Maximum storage", "Premium support"],
  },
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
        {/* Top: Image + Overview */}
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

        {/* Available Boxes Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mt-20 md:mt-28"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold mb-5 uppercase tracking-wider">
              Available Boxes
            </div>
            <h3
              className="text-3xl md:text-4xl font-black tracking-tight"
              style={{ fontFamily: "'Space Grotesk', 'Inter', sans-serif" }}
            >
              Choose Your{" "}
              <span className="bg-gradient-to-r from-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                Perfect Box
              </span>
            </h3>
            <p className="text-white/65 mt-3 max-w-xl mx-auto">
              Every box includes complete in-home setup, Wi-Fi configuration, and a full walkthrough.
            </p>
          </div>

          {/* Product Cards */}
          <div className="grid md:grid-cols-3 gap-5 mb-8">
            {products.map((product, i) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="group relative bg-white rounded-3xl overflow-hidden text-foreground shadow-2xl shadow-purple-900/40 hover:-translate-y-1 transition-transform duration-300"
                data-testid={`card-product-${i}`}
              >
                {/* Image area */}
                <div className="relative bg-gradient-to-br from-slate-50 to-slate-100 aspect-[4/3] flex items-center justify-center p-6">
                  <span
                    className={`absolute top-4 left-4 ${product.badgeColor} text-white text-[11px] font-extrabold uppercase tracking-wider px-3 py-1.5 rounded-md shadow-md z-10`}
                  >
                    {product.badge}
                  </span>
                  <img
                    src={mediaBoxImage}
                    alt={product.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Body */}
                <div className="p-6">
                  <h4
                    className="text-xl font-bold mb-1 text-foreground"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {product.name}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3">{product.tagline}</p>

                  {/* Star row */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        size={14}
                        className="fill-amber-400 text-amber-400"
                      />
                    ))}
                    <span className="text-xs text-muted-foreground ml-1.5 font-medium">Local favorite</span>
                  </div>

                  {/* Bullets */}
                  <ul className="space-y-2 mb-5">
                    {product.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-foreground/80">
                        <Check size={16} className="text-purple-600 mt-0.5 shrink-0" strokeWidth={3} />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    onClick={scrollToContact}
                    className="w-full rounded-full bg-gradient-to-r from-fuchsia-600 to-purple-700 hover:from-fuchsia-500 hover:to-purple-600 text-white font-bold shadow-md shadow-fuchsia-600/30"
                    data-testid={`button-product-${i}`}
                  >
                    Ask About This Box
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Trust strip */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-fuchsia-500 to-purple-700 flex items-center justify-center shrink-0 shadow-md shadow-fuchsia-500/30">
                <ShieldCheck size={22} className="text-white" />
              </div>
              <div>
                <p className="font-bold text-white">Worry-Free Purchase</p>
                <p className="text-sm text-white/65">Setup included with every box — no figuring it out alone.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shrink-0 shadow-md shadow-cyan-500/30">
                <Truck size={22} className="text-white" />
              </div>
              <div>
                <p className="font-bold text-white">Local San Antonio Service</p>
                <p className="text-sm text-white/65">In-home delivery and setup right to your door.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
