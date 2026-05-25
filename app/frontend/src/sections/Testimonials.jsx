import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
    {
        quote: "Our guests now take photos of the bottles. Label Springs made our room amenity feel like a five-star detail.",
        name: "Areeba Khan",
        role: "GM, Grand Palace Hotel",
        img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=85",
    },
    {
        quote: "Tiny detail, huge difference. Our café finally looks as intentional as our coffee.",
        name: "Imran Wani",
        role: "Owner, Luxe Lounge Café",
        img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=85",
    },
    {
        quote: "Every couple I plan for now asks for branded bottles. Label Springs is on speed-dial.",
        name: "Nazia Bhat",
        role: "Founder, Royal Weddings",
        img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=85",
    },
];

export default function Testimonials() {
    return (
        <section
            data-testid="testimonials-section"
            className="py-24 md:py-32 bg-white"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <p className="text-overline text-aqua mb-4">
                        Loved by hospitality
                    </p>
                    <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.05]">
                        Brands that trusted us
                        <span className="italic text-aqua"> first.</span>
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {TESTIMONIALS.map((t, i) => (
                        <motion.figure
                            key={t.name}
                            data-testid={`testimonial-${i}`}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ delay: i * 0.1, duration: 0.7 }}
                            className="relative p-8 md:p-10 rounded-3xl bg-cream border border-ink/5 hover:border-gold/30 transition-colors duration-500"
                        >
                            <Quote
                                className="absolute top-7 right-7 w-8 h-8 text-gold/60"
                                strokeWidth={1.4}
                            />
                            <blockquote className="font-display text-xl md:text-[22px] leading-snug text-ink">
                                "{t.quote}"
                            </blockquote>
                            <figcaption className="mt-8 flex items-center gap-3">
                                <img
                                    src={t.img}
                                    alt={t.name}
                                    className="h-11 w-11 rounded-full object-cover ring-1 ring-ink/10"
                                />
                                <div>
                                    <div className="font-medium text-ink">
                                        {t.name}
                                    </div>
                                    <div className="text-sm text-muted">
                                        {t.role}
                                    </div>
                                </div>
                            </figcaption>
                        </motion.figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
