import { motion } from "framer-motion";

const BEFORE =
    "https://images.unsplash.com/photo-1616118132534-381148898bb4?auto=format&fit=crop&w=900&q=85";
const AFTER =
    "https://images.unsplash.com/photo-1564419320461-6870880221ad?auto=format&fit=crop&w=900&q=85";

export default function BeforeAfter() {
    return (
        <section
            data-testid="before-after-section"
            className="py-24 md:py-32 bg-white"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="text-center max-w-3xl mx-auto mb-14">
                    <p className="text-overline text-aqua mb-4">
                        Before · After
                    </p>
                    <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.05]">
                        Your guests notice
                        <span className="italic text-aqua">
                            {" "}
                            the difference.
                        </span>
                    </h2>
                    <p className="mt-5 text-muted text-lg">
                        A blank bottle is forgotten. A branded one is
                        photographed, posted, remembered.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-stretch">
                    {[
                        {
                            label: "Before",
                            tagline: "Generic. Forgettable.",
                            img: BEFORE,
                            tone: "muted",
                        },
                        {
                            label: "After",
                            tagline: "Branded. Premium. Yours.",
                            img: AFTER,
                            tone: "premium",
                        },
                    ].map((b, i) => (
                        <motion.div
                            key={b.label}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: i * 0.15, duration: 0.7 }}
                            className={`relative overflow-hidden rounded-3xl ${
                                b.tone === "premium"
                                    ? "ring-1 ring-gold/40"
                                    : "ring-1 ring-ink/5"
                            }`}
                        >
                            <img
                                src={b.img}
                                alt={`${b.label} water bottle`}
                                className={`w-full h-[420px] md:h-[520px] object-cover transition-all duration-700 ${
                                    b.tone === "muted"
                                        ? "grayscale"
                                        : "saturate-110"
                                }`}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                            <div className="absolute top-5 left-5">
                                <span
                                    className={`text-overline px-3 py-1.5 rounded-full ${
                                        b.tone === "premium"
                                            ? "bg-gold text-ink"
                                            : "bg-white/80 text-ink"
                                    }`}
                                >
                                    {b.label}
                                </span>
                            </div>
                            <div className="absolute bottom-7 left-7 right-7 text-white">
                                <div className="font-display text-2xl md:text-3xl">
                                    {b.tagline}
                                </div>
                                <div className="mt-1 text-white/80 text-sm">
                                    {b.tone === "premium"
                                        ? "Custom logo · gold foil · soft-touch lamination"
                                        : "Off-the-shelf · no recall value"}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
