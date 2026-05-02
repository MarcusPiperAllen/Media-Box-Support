import { motion } from "framer-motion";
import { ShieldCheck, Clock, Users, MapPin } from "lucide-react";

const stats = [
  { icon: ShieldCheck, label: "Trustworthy", desc: "No hidden fees, no jargon — just honest, straightforward help." },
  { icon: Users, label: "Patient", desc: "We take time to teach you your remote, menus, and basic controls." },
  { icon: Clock, label: "Prompt", desc: "Quick scheduling so you aren't stuck waiting weeks for help." },
  { icon: MapPin, label: "Local", desc: "Based right here in San Antonio, serving our neighbors directly." },
];

export default function About() {
  return (
    <section id="about" className="relative py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl mx-auto text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-50 text-purple-700 text-xs font-bold mb-5 border border-purple-200 uppercase tracking-wider">
            About Melvin's
          </div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-black mb-5 text-foreground tracking-tight"
            style={{ fontFamily: "'Space Grotesk', 'Inter', sans-serif" }}
          >
            Your Local Neighborhood{" "}
            <span className="bg-gradient-to-r from-fuchsia-600 to-purple-700 bg-clip-text text-transparent">
              Tech Helper
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Melvin's Media Box Setup is a local service helping everyday people in San Antonio get their home entertainment devices set up and working. Friendly, local, and focused on making technology easy for everyone.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group relative bg-white border border-border rounded-2xl p-6 hover:border-purple-300 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300"
                data-testid={`card-about-${index}`}
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-fuchsia-500/10 to-cyan-400/10 rounded-bl-full rounded-tr-2xl" />
                <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-fuchsia-500 to-purple-700 flex items-center justify-center text-white mb-4 shadow-md shadow-purple-500/30">
                  <Icon size={22} strokeWidth={2} />
                </div>
                <h3 className="text-lg font-bold mb-2 text-foreground">{stat.label}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{stat.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
