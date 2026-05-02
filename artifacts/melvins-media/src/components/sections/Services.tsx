import { motion } from "framer-motion";
import { ShoppingCart, Tv, Wifi, Gamepad2, BookOpen, Wrench, Headphones } from "lucide-react";

const services = [
  {
    icon: ShoppingCart,
    title: "Media Box Sales",
    description:
      "Choose from available home entertainment devices with setup guidance included. We help you pick the right box for your TV.",
  },
  {
    icon: Tv,
    title: "TV Box Setup",
    description:
      "Get your device connected to your TV and ready to use. We handle the cables, inputs, and configuration.",
  },
  {
    icon: Wifi,
    title: "Wi-Fi Connection Help",
    description:
      "Make sure your device is connected to the right network. We walk you through network selection and verify your connection.",
  },
  {
    icon: Gamepad2,
    title: "Remote Setup",
    description:
      "Learn how to use your remote, navigate menus, and control basic functions. Feel comfortable before we leave.",
  },
  {
    icon: BookOpen,
    title: "Device Walkthroughs",
    description:
      "Get a clear step-by-step walkthrough after setup. We show you exactly how to use your device confidently.",
  },
  {
    icon: Wrench,
    title: "Troubleshooting",
    description:
      "Get help when your device will not connect, freezes, or is not working correctly. We diagnose and fix the issue.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description:
      "Ask questions after setup if you need help. We are available to assist even after the initial visit.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function Services() {
  return (
    <section id="services" className="relative py-20 md:py-28 bg-gradient-to-b from-white via-purple-50/40 to-white overflow-hidden">
      {/* Decorative blob */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl mx-auto text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-50 text-cyan-700 text-xs font-bold mb-5 border border-cyan-200 uppercase tracking-wider">
            Setup Support
          </div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-black mb-5 text-foreground tracking-tight"
            style={{ fontFamily: "'Space Grotesk', 'Inter', sans-serif" }}
          >
            Every Step of Your Setup,{" "}
            <span className="bg-gradient-to-r from-fuchsia-600 to-purple-700 bg-clip-text text-transparent">
              Covered
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From choosing the right device to learning how to use it, we handle every part of the process — clearly and patiently.
          </p>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            const isLast = index === services.length - 1;
            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                className={`group relative bg-white border border-border rounded-2xl p-7 hover:border-purple-300 hover:shadow-xl hover:shadow-purple-500/10 hover:-translate-y-1 transition-all duration-300 ${
                  isLast ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
                data-testid={`card-service-${index}`}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-fuchsia-500 to-purple-700 flex items-center justify-center text-white mb-5 shadow-md shadow-purple-500/30 group-hover:scale-110 transition-transform duration-300">
                  <Icon size={22} strokeWidth={2} />
                </div>
                <h3 className="text-lg font-bold mb-2.5 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{service.description}</p>

                {/* Number badge */}
                <span className="absolute top-5 right-5 text-3xl font-black text-purple-100 group-hover:text-purple-200 transition-colors leading-none">
                  0{index + 1}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
