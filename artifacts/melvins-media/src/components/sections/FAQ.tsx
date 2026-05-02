import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What devices do you sell and set up?",
    answer:
      "We sell and set up home entertainment media box devices with setup guidance included. When you purchase a device through us, we handle the full setup so your TV is ready to use right away.",
  },
  {
    question: "Do you offer in-home setup?",
    answer:
      "Yes, we come directly to your location across San Antonio. We help you get your device connected to your TV and Wi-Fi, and we walk you through how to use it before we leave.",
  },
  {
    question: "What if my device stops working after setup?",
    answer:
      "We offer troubleshooting support to help you get back up and running. If your device is not connecting, freezing, or not behaving correctly, reach out and we will help you sort it out.",
  },
  {
    question: "Can you help me learn how to use my device?",
    answer:
      "Absolutely. We walk you through your device, remote, and menus step by step. Our goal is for you to feel comfortable and confident using your setup, not just have it plugged in.",
  },
  {
    question: "How do I get started?",
    answer:
      "Fill out the contact form on this page or call or email us directly at 210-693-2352 or help@gmail.com. We will get back to you quickly to schedule a visit that works for your schedule.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-50 text-purple-700 text-xs font-bold mb-5 border border-purple-200 uppercase tracking-wider">
              Common Questions
            </div>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-black mb-4 text-foreground tracking-tight"
              style={{ fontFamily: "'Space Grotesk', 'Inter', sans-serif" }}
            >
              Frequently Asked{" "}
              <span className="bg-gradient-to-r from-fuchsia-600 to-purple-700 bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Have another question? Reach out through the contact form below.
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white border border-border rounded-2xl px-6 py-1 data-[state=open]:border-purple-300 data-[state=open]:shadow-lg data-[state=open]:shadow-purple-500/10 transition-all duration-200"
                data-testid={`faq-item-${index}`}
              >
                <AccordionTrigger className="text-left font-bold text-foreground hover:text-purple-600 hover:no-underline py-5 text-base">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5 text-sm">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
