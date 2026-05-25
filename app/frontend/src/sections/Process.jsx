import { motion } from "framer-motion";
import { Upload, Palette, Printer, Truck } from "lucide-react";

const STEPS = [
    {
        n: "01",
        icon: Upload,
        title: "Share Your Logo",
        body: "Drop us your logo & a few brand notes on WhatsApp or email.",
    },
    {
        n: "02",
        icon: Palette,
        title: "We Design Labels",
        body: "Our designers craft 2–3 label concepts within 48 hours.",
    },
    {
        n: "03",
        icon: Printer,
        title: "Printing & Packaging",
        body: "Premium printing, food-grade bottles, careful packaging.",
    },
    {
        n: "04",
        icon: Truck,
        title: "Delivered To You",
        body: "Doorstep delivery across Srinagar & nearby regions.",
    },
];

export default function Process() {
    return (
        <section
            id="process"
            data-testid="process-section"
            className="py-24 md:py-32 bg-white"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <p className="text-overline text-aqua mb-4">
                        From idea to doorstep
                    </p>
                    <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.05]">
                        Four simple steps.
                        <span className="italic text-aqua"> Zero hassle.</span>
                    </h2>
                </div>

                <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6">
                    {/* connecting line on desktop */}
                    <div
                        aria-hidden
                        className="hidden lg:block absolute top-7 left-0 right-0 h-px bg-gradient-to-r from-transparent via-aqua/40 to-transparent"
                    />
                    {STEPS.map((s, i) => {
                        const Icon = s.icon;
                        return (
                            <motion.div
                                key={s.n}
                                data-testid={`process-step-${s.n}`}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-80px" }}
                                transition={{
                                    delay: i * 0.1,
                                    duration: 0.7,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="relative flex flex-col items-start"
                            >
                                <div className="relative h-14 w-14 rounded-full bg-white ring-1 ring-aqua/30 grid place-items-center text-aqua shadow-[0_8px_24px_-12px_rgba(0,123,143,0.4)]">
                                    <Icon
                                        className="w-5 h-5"
                                        strokeWidth={1.6}
                                    />
                                    <span className="absolute -top-2 -right-3 bg-ink text-cream text-[10px] tracking-[0.2em] px-2 py-1 rounded-full">
                                        {s.n}
                                    </span>
                                </div>
                                <h3 className="mt-6 font-display text-2xl leading-tight">
                                    {s.title}
                                </h3>
                                <p className="mt-2 text-muted leading-relaxed">
                                    {s.body}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
