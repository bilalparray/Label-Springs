import { motion } from "framer-motion";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
    {
        q: "What is the minimum order quantity?",
        a: "Our minimum order is 100 bottles. This makes branded bottles accessible for one-off weddings, small cafés, and short-term campaigns — not just hotels.",
    },
    {
        q: "Do you deliver outside Srinagar?",
        a: "Yes. We deliver across Srinagar and nearby regions in Jammu & Kashmir. For larger orders, we can arrange logistics further across India — just ask on WhatsApp.",
    },
    {
        q: "Can we use our own logo and design?",
        a: "Absolutely. Send us your logo and a few brand notes. Our designers will craft 2–3 label concepts and refine the chosen one before printing.",
    },
    {
        q: "How long does printing and delivery take?",
        a: "Typical turnaround is 5–7 working days from approved design to doorstep delivery within Srinagar. Rush orders are possible for events — talk to us.",
    },
    {
        q: "What bottle sizes and materials do you offer?",
        a: "We offer 330ml, 500ml, and 750ml in food-grade PET and premium glass. Label finishes include matte, gloss, soft-touch laminate, and gold-foil accents.",
    },
    {
        q: "Is the water food-grade and safe?",
        a: "Yes. We work with certified bottling partners. Every bottle is hygienically sealed, BPA-free, and meets food-safety standards.",
    },
];

export default function FAQ() {
    return (
        <section
            id="faq"
            data-testid="faq-section"
            className="py-24 md:py-32 bg-cream"
        >
            <div className="max-w-5xl mx-auto px-6 md:px-10">
                <div className="text-center mb-12">
                    <p className="text-overline text-aqua mb-4">
                        Frequently asked
                    </p>
                    <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.05]">
                        Answers, before
                        <span className="italic text-aqua"> you ask.</span>
                    </h2>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.7 }}
                >
                    <Accordion
                        type="single"
                        collapsible
                        className="bg-white rounded-3xl border border-ink/5 px-2 md:px-6"
                        data-testid="faq-accordion"
                    >
                        {FAQS.map((item, i) => (
                            <AccordionItem
                                key={item.q}
                                value={`faq-${i}`}
                                className="border-ink/5"
                            >
                                <AccordionTrigger
                                    data-testid={`faq-trigger-${i}`}
                                    className="py-6 px-4 md:px-6 text-left font-display text-lg md:text-xl hover:no-underline hover:text-aqua data-[state=open]:text-aqua"
                                >
                                    {item.q}
                                </AccordionTrigger>
                                <AccordionContent className="px-4 md:px-6 pb-6 text-muted text-base leading-relaxed">
                                    {item.a}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </motion.div>
            </div>
        </section>
    );
}
