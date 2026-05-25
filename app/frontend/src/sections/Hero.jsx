import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/site";

const HERO_IMAGE =
    "https://images.pexels.com/photos/5864625/pexels-photo-5864625.jpeg?auto=compress&cs=tinysrgb&w=1400";

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] },
    }),
};

export default function Hero() {
    return (
        <section
            id="top"
            data-testid="hero-section"
            className="relative pt-32 md:pt-40 pb-20 md:pb-28 overflow-hidden"
        >
            {/* Decorative background */}
            <div className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute -top-32 -left-32 h-[480px] w-[480px] rounded-full bg-aqua/15 blur-[120px]" />
                <div className="absolute top-1/3 -right-24 h-[360px] w-[360px] rounded-full bg-gold/20 blur-[140px]" />
                <div className="absolute inset-0 grain opacity-50" />
            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                {/* Copy */}
                <div className="lg:col-span-7">
                    <motion.div
                        initial="hidden"
                        animate="show"
                        variants={fadeUp}
                        custom={0}
                        className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-ink/70"
                    >
                        <Sparkles className="w-3.5 h-3.5 text-gold" />
                        Srinagar's Premium Label Studio
                    </motion.div>

                    <motion.h1
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        custom={1}
                        className="mt-7 font-display text-[44px] sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-balance"
                    >
                        Turn Every Bottle
                        <br />
                        Into <span className="italic text-aqua">Your Brand</span>
                        <span className="text-gold">.</span>
                    </motion.h1>

                    <motion.p
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        custom={2}
                        className="mt-6 max-w-xl text-lg md:text-xl text-muted leading-relaxed"
                    >
                        Custom branded water bottles for hotels, restaurants,
                        cafes & events. Designed in Srinagar, delivered to your
                        doorstep — from just 100 bottles.
                    </motion.p>

                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        custom={3}
                        className="mt-9 flex flex-col sm:flex-row gap-4"
                    >
                        <a
                            href={buildWhatsAppLink()}
                            target="_blank"
                            rel="noreferrer"
                            data-testid="hero-cta-whatsapp"
                            className="group inline-flex items-center justify-center gap-2 rounded-full bg-aqua hover:bg-aqua-dark text-white px-8 py-4 font-medium shadow-[0_12px_36px_-12px_rgba(0,123,143,0.55)] transition-all duration-300 hover:-translate-y-0.5"
                        >
                            Get Quote on WhatsApp
                            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                        <a
                            href="#showcase"
                            data-testid="hero-cta-samples"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white/60 hover:bg-white text-ink px-8 py-4 font-medium transition-colors duration-300"
                        >
                            View Samples
                        </a>
                    </motion.div>

                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        custom={4}
                        className="mt-12 flex items-center gap-8"
                    >
                        {[
                            { k: "100+", v: "Min. Order" },
                            { k: "48h", v: "Design Turnaround" },
                            { k: "150+", v: "Brands Served" },
                        ].map((s) => (
                            <div key={s.v}>
                                <div className="font-display text-3xl text-ink">
                                    {s.k}
                                </div>
                                <div className="text-overline text-muted mt-1">
                                    {s.v}
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Visual */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="lg:col-span-5 relative"
                >
                    <div className="relative rounded-[28px] overflow-hidden ring-1 ring-ink/5 shadow-[0_40px_80px_-30px_rgba(0,123,143,0.35)]">
                        <img
                            src={HERO_IMAGE}
                            alt="Premium branded water bottles in a hospitality setting"
                            className="w-full h-[560px] object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
                    </div>

                    {/* Floating spec card */}
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute -left-6 bottom-10 glass rounded-2xl p-4 w-60 shadow-xl"
                    >
                        <div className="text-overline text-aqua">Featured</div>
                        <div className="font-display text-lg mt-1 leading-tight">
                            Grand Palace Hotel
                        </div>
                        <div className="text-xs text-muted mt-1">
                            500 bottles · Gold foil label · 750ml glass
                        </div>
                        <div className="mt-3 flex -space-x-1.5">
                            <span className="h-5 w-5 rounded-full bg-gold ring-2 ring-white" />
                            <span className="h-5 w-5 rounded-full bg-aqua ring-2 ring-white" />
                            <span className="h-5 w-5 rounded-full bg-ink ring-2 ring-white" />
                        </div>
                    </motion.div>

                    <div className="absolute -top-4 -right-4 rounded-full bg-gold/95 text-ink px-4 py-2 text-xs uppercase tracking-[0.2em] shadow-lg">
                        Made in Srinagar
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
