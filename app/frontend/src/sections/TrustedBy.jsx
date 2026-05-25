import { motion } from "framer-motion";

const BRANDS = [
    "Grand Palace Hotel",
    "Oceanview Resort",
    "Luxe Lounge Café",
    "Royal Weddings",
    "Saffron Bistro",
    "Dal View Retreat",
];

export default function TrustedBy() {
    return (
        <section
            data-testid="trusted-by-section"
            className="py-16 md:py-20 border-y border-ink/5 bg-white/50"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <p className="text-overline text-muted text-center mb-10">
                    Trusted by hospitality brands across Kashmir
                </p>
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.8 }}
                    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-6 items-center"
                >
                    {BRANDS.map((b, i) => (
                        <motion.div
                            key={b}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05, duration: 0.5 }}
                            className="font-display text-center text-[15px] md:text-base text-ink/70 tracking-[0.18em] uppercase hover:text-ink transition-colors duration-300"
                        >
                            {b}
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
