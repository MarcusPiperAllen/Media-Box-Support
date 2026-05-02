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
      "Yes, we come directly to your location. We help you get your device connected to your TV and Wi-Fi, and we walk you through how to use it before we leave.",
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
      "Fill out the contact form on this page or call or email us directly. We will get back to you quickly to schedule a visit that works for your schedule.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-20 md:py-32 bg-muted/40 border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/8 text-primary text-sm font-semibold mb-5 border border-primary/15">
              Common Questions
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground tracking-tight">
              Frequently Asked Questions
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
                className="bg-card border border-border rounded-2xl px-6 py-1 data-[state=open]:border-accent/40 transition-all duration-200"
                data-testid={`faq-item-${index}`}
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-accent hover:no-underline py-5 text-base">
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
