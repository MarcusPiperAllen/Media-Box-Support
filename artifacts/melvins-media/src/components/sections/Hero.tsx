import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Settings, Wifi, HelpCircle, Tv } from "lucide-react";

export default function Hero() {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-primary text-primary-foreground">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 opacity-10 pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-accent blur-[100px]" />
      </div>
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 opacity-10 pointer-events-none">
        <div className="w-[500px] h-[500px] rounded-full bg-white blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/20 text-sm font-medium mb-6">
              <span className="flex h-2 w-2 rounded-full bg-accent"></span>
              San Antonio's Trusted Tech Helper
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 tracking-tight">
              Simple TV Box Setup & <br className="hidden md:block" />
              <span className="text-accent">Home Entertainment</span> Support
            </h1>
            
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 leading-relaxed max-w-xl">
              Get help choosing, connecting, and understanding your media box so your TV setup works smoothly. No jargon, just clear help from a neighbor who knows their stuff.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={scrollToContact}
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg rounded-full px-8 h-14 group"
              >
                Request Setup Help
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] bg-primary-foreground/5 border border-primary-foreground/10 flex items-center justify-center p-8">
               {/* Illustration / Graphic representing media setup */}
               <div className="relative w-full max-w-md">
                 <div className="absolute inset-0 bg-accent/20 blur-3xl rounded-full"></div>
                 <div className="bg-card rounded-2xl shadow-xl p-6 relative z-10 border border-border">
                    <div className="h-40 bg-muted rounded-xl mb-6 flex items-center justify-center border border-border overflow-hidden relative">
                      <Tv className="w-16 h-16 text-muted-foreground/30" />
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-accent"></div>
                    </div>
                    <div className="flex gap-4 justify-between">
                      <div className="flex-1 bg-muted h-16 rounded-xl flex items-center justify-center border border-border">
                        <Settings className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1 bg-muted h-16 rounded-xl flex items-center justify-center border border-border">
                        <Wifi className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1 bg-muted h-16 rounded-xl flex items-center justify-center border border-border">
                        <HelpCircle className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                 </div>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
