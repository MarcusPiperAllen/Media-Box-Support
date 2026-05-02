import { motion } from "framer-motion";
import { ShieldCheck, Clock, Users } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
            Your Local Neighborhood Tech Helper
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Melvin's Media Box Setup is a local service helping everyday people get their home entertainment devices set up and working. Friendly, local, and focused on making technology easy for everyone in San Antonio.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card p-8 rounded-3xl border border-border shadow-sm text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mx-auto mb-6">
              <ShieldCheck size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-foreground">Trustworthy Help</h3>
            <p className="text-muted-foreground">
              No hidden fees, no jargon. Just straightforward, honest help getting your devices working perfectly.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-card p-8 rounded-3xl border border-border shadow-sm text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-6">
              <Users size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-foreground">Patient Walkthroughs</h3>
            <p className="text-muted-foreground">
              We don't just set it up and leave. We take the time to teach you how to use your new remote and menus.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-card p-8 rounded-3xl border border-border shadow-sm text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mx-auto mb-6">
              <Clock size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-foreground">Prompt Service</h3>
            <p className="text-muted-foreground">
              Based right here in San Antonio, we schedule prompt in-home visits so you aren't waiting weeks for help.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
