import { motion } from "framer-motion";
import { ShoppingCart, Tv, Wifi, Gamepad2, BookOpen, Wrench, Headphones } from "lucide-react";

const services = [
  {
    icon: ShoppingCart,
    title: "Media Box Sales",
    description:
      "Choose from available home entertainment devices with setup guidance included. We help you pick the right box for your TV and situation.",
  },
  {
    icon: Tv,
    title: "TV Box Setup",
    description:
      "Get your device connected to your TV and ready to use. We handle the cables, inputs, and configuration so everything displays correctly.",
  },
  {
    icon: Wifi,
    title: "Wi-Fi Connection Help",
    description:
      "Make sure your device is connected to the right network. We walk you through network selection and verify your connection is stable.",
  },
  {
    icon: Gamepad2,
    title: "Remote Setup",
    description:
      "Learn how to use your remote, navigate menus, and control basic functions. We make sure you feel comfortable before we leave.",
  },
  {
    icon: BookOpen,
    title: "Device Walkthroughs",
    description:
      "Get a clear step-by-step walkthrough after setup. We show you exactly how to find what you want and use your device confidently.",
  },
  {
    icon: Wrench,
    title: "Troubleshooting",
    description:
      "Get help when your device will not connect, freezes, or is not working correctly. We diagnose the issue and get you back up and running.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description:
      "Ask questions after setup if you need help. We are available to assist even after the initial visit so you are never left stuck.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-5 border border-accent/20">
            What We Do
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-5 text-foreground tracking-tight">
            Every Step of Your Setup, Covered
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From choosing the right device to learning how to use it, we handle
            every part of the process — clearly and patiently.
          </p>
        </div>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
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
                className={`group bg-card border border-border rounded-3xl p-8 hover:border-accent/40 hover:shadow-md transition-all duration-300 ${
                  isLast ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
                data-testid={`card-service-${index}`}
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/8 group-hover:bg-accent/10 text-primary group-hover:text-accent flex items-center justify-center mb-5 transition-colors duration-300">
                  <Icon size={22} strokeWidth={1.8} />
                </div>
                <h3 className="text-lg font-bold mb-3 text-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
