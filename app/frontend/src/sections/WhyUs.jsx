import { motion } from "framer-motion";
import {
    Package,
    Truck,
    PenTool,
    Wallet,
    Sparkles,
    ShieldCheck,
} from "lucide-react";

const FEATURES = [
    {
        icon: Package,
        title: "Minimum 100 Bottles",
        body: "Start small. Test branding for an event or a season — without the bulk-order pressure.",
    },
    {
        icon: Truck,
        title: "Fast, Local Delivery",
        body: "Door-to-door delivery across Srinagar and nearby regions within days, not weeks.",
    },
    {
        icon: PenTool,
        title: "Custom Label Design",
        body: "Our in-house designers craft labels that match your brand — typography, foil, and finish.",
    },
    {
        icon: Wallet,
        title: "Affordable Bulk Branding",
        body: "Premium aesthetics, transparent pricing. Built for restaurants, hotels & weddings.",
    },
    {
        icon: Sparkles,
        title: "Premium Print Quality",
        body: "Waterproof inks, soft-touch laminate, optional gold-foil accents. Made to be noticed.",
    },
    {
        icon: ShieldCheck,
        title: "Food-Grade Packaging",
        body: "BPA-free PET bottles, hygienically sealed and labeled — safe for any guest.",
    },
];

export default function WhyUs() {
    return (
        <section
            id="why"
            data-testid="why-us-section"
            className="py-24 md:py-32"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="grid lg:grid-cols-12 gap-10 mb-16 items-end">
                    <div className="lg:col-span-7">
                        <p className="text-overline text-aqua mb-4">
                            Why Label Springs
                        </p>
                        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
                            Branding that ages well —
                            <span className="italic text-aqua"> bottle by bottle.</span>
                        </h2>
                    </div>
                    <p className="lg:col-span-5 text-muted text-lg leading-relaxed">
                        We help hospitality businesses turn a humble water
                        bottle into a quiet, lasting brand impression. Every
                        detail considered, every label intentional.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                    {FEATURES.map((f, i) => {
                        const Icon = f.icon;
                        return (
                            <motion.div
                                key={f.title}
                                data-testid={`why-card-${i}`}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-80px" }}
                                transition={{
                                    delay: i * 0.06,
                                    duration: 0.6,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="group relative p-8 md:p-9 bg-white rounded-2xl border border-ink/5 hover:border-aqua/30 hover:shadow-[0_20px_50px_-30px_rgba(0,123,143,0.35)] transition-all duration-500"
                            >
                                <div className="h-12 w-12 rounded-xl bg-aqua/10 grid place-items-center text-aqua group-hover:bg-aqua group-hover:text-white transition-colors duration-500">
                                    <Icon className="w-5 h-5" strokeWidth={1.6} />
                                </div>
                                <h3 className="mt-6 font-display text-2xl leading-tight">
                                    {f.title}
                                </h3>
                                <p className="mt-3 text-muted leading-relaxed">
                                    {f.body}
                                </p>
                                <div className="absolute right-8 bottom-8 h-px w-8 bg-gold/0 group-hover:bg-gold transition-all duration-500 group-hover:w-14" />
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
