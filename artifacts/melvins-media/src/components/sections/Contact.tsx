import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Phone, Send, CheckCircle, MapPin } from "lucide-react";
import { useState } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  message: z.string().min(10, "Please describe how we can help (at least 10 characters)"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", message: "" },
  });

  function onSubmit(values: ContactFormValues) {
    console.log(values);
    setSubmitted(true);
  }

  return (
    <section
      id="contact"
      className="relative py-20 md:py-28 overflow-hidden text-white"
      style={{
        background:
          "radial-gradient(ellipse at top right, #6b21a8 0%, transparent 55%), radial-gradient(ellipse at bottom left, #1e1b4b 0%, transparent 60%), linear-gradient(135deg, #1a0b2e 0%, #2d1b4e 50%, #1e1b4b 100%)",
      }}
    >
      <div className="absolute top-1/3 -right-32 w-[400px] h-[400px] rounded-full bg-fuchsia-600/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 -left-32 w-[400px] h-[400px] rounded-full bg-cyan-500/15 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start max-w-6xl mx-auto">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold mb-6 uppercase tracking-wider">
              Get In Touch
            </div>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-black mb-5 tracking-tight leading-tight"
              style={{ fontFamily: "'Space Grotesk', 'Inter', sans-serif" }}
            >
              Request{" "}
              <span className="bg-gradient-to-r from-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                Setup Help
              </span>
            </h2>
            <p className="text-lg text-white/75 mb-10 leading-relaxed">
              Fill out the form and we will get back to you quickly to schedule a visit. You can also reach us directly by phone or email.
            </p>

            <div className="space-y-5">
              <a
                href="mailto:help@gmail.com"
                className="flex items-center gap-4 group p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-fuchsia-400/40 transition-all"
                data-testid="link-email"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-fuchsia-500 to-purple-700 flex items-center justify-center text-white shadow-md shadow-fuchsia-500/30 shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs text-white/50 font-bold uppercase tracking-wider mb-0.5">Email Us</p>
                  <p className="font-bold text-white group-hover:text-fuchsia-300 transition-colors">
                    help@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="tel:2106932352"
                className="flex items-center gap-4 group p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/40 transition-all"
                data-testid="link-phone"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-md shadow-cyan-500/30 shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs text-white/50 font-bold uppercase tracking-wider mb-0.5">Call Us</p>
                  <p className="font-bold text-white group-hover:text-cyan-300 transition-colors">
                    210-693-2352
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-violet-700 flex items-center justify-center text-white shadow-md shadow-purple-500/30 shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs text-white/50 font-bold uppercase tracking-wider mb-0.5">Service Area</p>
                  <p className="font-bold text-white">San Antonio, TX</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="bg-white rounded-3xl p-7 md:p-9 shadow-2xl shadow-purple-900/40 text-foreground"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-10 gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-700 flex items-center justify-center text-white shadow-lg shadow-fuchsia-500/30">
                  <CheckCircle size={36} />
                </div>
                <h3 className="text-2xl font-bold text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Message Sent
                </h3>
                <p className="text-muted-foreground max-w-sm">
                  Thanks for reaching out. We will get back to you soon to schedule your setup.
                </p>
                <Button
                  variant="outline"
                  className="mt-2 rounded-full"
                  onClick={() => {
                    setSubmitted(false);
                    form.reset();
                  }}
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <h3 className="text-xl font-bold mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Send us a message
                  </h3>
                  <p className="text-sm text-muted-foreground !mt-0 mb-2">
                    Fill in the details below and we'll be in touch.
                  </p>
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-semibold">Full Name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Your name"
                            className="rounded-xl h-11"
                            data-testid="input-name"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-semibold">Email Address</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="your@email.com"
                            className="rounded-xl h-11"
                            data-testid="input-email"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-semibold">Phone Number</FormLabel>
                        <FormControl>
                          <Input
                            type="tel"
                            placeholder="(210) 000-0000"
                            className="rounded-xl h-11"
                            data-testid="input-phone"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-semibold">How can we help?</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Describe your setup needs or questions..."
                            className="rounded-xl min-h-[120px] resize-none"
                            data-testid="input-message"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    className="w-full h-12 rounded-full bg-gradient-to-r from-fuchsia-600 to-purple-700 hover:from-fuchsia-500 hover:to-purple-600 text-white font-bold text-base shadow-lg shadow-fuchsia-600/30"
                    data-testid="button-submit"
                  >
                    Request Setup Help
                    <Send className="ml-2 w-4 h-4" />
                  </Button>
                </form>
              </Form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
