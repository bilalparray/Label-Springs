import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/site";

const ITEMS = [
    {
        title: "Hotel Suite Service",
        client: "Grand Palace Hotel",
        img: "https://images.unsplash.com/photo-1551776235-dde6d482980b?auto=format&fit=crop&w=1100&q=85",
        spec: "750ml glass · Gold foil emboss",
        span: "lg:col-span-2 lg:row-span-2 h-[460px] lg:h-auto",
    },
    {
        title: "Wedding Welcome Pack",
        client: "Royal Weddings",
        img: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=85",
        spec: "500ml PET · Pearl finish",
        span: "h-[300px]",
    },
    {
        title: "Restaurant Table Service",
        client: "Saffron Bistro",
        img: "https://images.unsplash.com/photo-1437418747212-8d9709afab22?auto=format&fit=crop&w=900&q=85",
        spec: "330ml glass · Letterpress label",
        span: "h-[300px]",
    },
    {
        title: "Café Takeaway",
        client: "Luxe Lounge Café",
        img: "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&w=900&q=85",
        spec: "500ml PET · Kraft wrap",
        span: "h-[300px]",
    },
    {
        title: "Conference Suite",
        client: "Dal View Retreat",
        img: "https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=900&q=85",
        spec: "750ml PET · Soft-touch laminate",
        span: "h-[300px]",
    },
];

export default function Showcase() {
    return (
        <section
            id="showcase"
            data-testid="showcase-section"
            className="py-24 md:py-32 bg-cream"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
                    <div>
                        <p className="text-overline text-aqua mb-4">
                            Product Showcase
                        </p>
                        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.05] max-w-2xl">
                            Quietly luxurious.
                            <span className="italic text-aqua"> Unmistakably yours.</span>
                        </h2>
                    </div>
                    <a
                        href={buildWhatsAppLink(
                            "Hi, I'd like to see more bottle samples from Label Springs.",
                        )}
                        target="_blank"
                        rel="noreferrer"
                        data-testid="showcase-cta"
                        className="inline-flex items-center gap-2 self-start text-aqua hover:text-aqua-dark font-medium"
                    >
                        Request samples
                        <ArrowUpRight className="w-4 h-4" />
                    </a>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 lg:grid-rows-2 gap-5">
                    {ITEMS.map((it, i) => (
                        <motion.div
                            key={it.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ delay: i * 0.07, duration: 0.7 }}
                            className={`group relative overflow-hidden rounded-3xl ring-1 ring-ink/5 ${it.span}`}
                        >
                            <img
                                src={it.img}
                                alt={it.title}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent opacity-90" />
                            <div className="absolute inset-0 p-6 md:p-7 flex flex-col justify-end text-white">
                                <div className="text-overline text-gold">
                                    {it.client}
                                </div>
                                <h3 className="mt-1.5 font-display text-2xl md:text-[28px] leading-tight">
                                    {it.title}
                                </h3>
                                <div className="mt-2 text-white/80 text-sm">
                                    {it.spec}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
