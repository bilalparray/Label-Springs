import { motion } from "framer-motion";
import { MessageCircle, ArrowUpRight } from "lucide-react";
import { buildWhatsAppLink, SITE } from "@/lib/site";

export default function CTASection() {
    return (
        <section
            data-testid="cta-section"
            className="relative isolate py-24 md:py-32 overflow-hidden bg-gradient-to-br from-aqua via-aqua-dark to-[#003B45]"
        >
            <div className="pointer-events-none absolute inset-0 grain opacity-30 mix-blend-overlay" />
            <div className="pointer-events-none absolute -top-32 -right-32 h-[420px] w-[420px] rounded-full bg-gold/25 blur-[120px]" />
            <div className="pointer-events-none absolute -bottom-32 -left-32 h-[420px] w-[420px] rounded-full bg-white/10 blur-[120px]" />

            <div className="relative max-w-5xl mx-auto px-6 md:px-10 text-center text-white">
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-overline text-gold/90"
                >
                    Let's make every bottle count
                </motion.p>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.8 }}
                    className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.04] text-balance"
                >
                    Ready to put your brand
                    <br />
                    <span className="italic text-gold">on every bottle?</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.7, delay: 0.15 }}
                    className="mt-6 max-w-xl mx-auto text-white/80 text-lg leading-relaxed"
                >
                    Get a custom quote within an hour. Min. order just{" "}
                    {SITE.minimumOrder} bottles. Pay only after design approval.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.7, delay: 0.25 }}
                    className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <a
                        href={buildWhatsAppLink()}
                        target="_blank"
                        rel="noreferrer"
                        data-testid="cta-whatsapp-button"
                        className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] text-white px-9 py-4 font-medium text-base shadow-[0_18px_40px_-12px_rgba(37,211,102,0.6)] transition-all duration-300 hover:-translate-y-0.5"
                    >
                        <MessageCircle className="w-5 h-5" />
                        Get Your Custom Quote
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                    <a
                        href={`mailto:${SITE.email}`}
                        data-testid="cta-email-button"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 text-white hover:bg-white hover:text-ink px-8 py-4 font-medium transition-colors duration-300"
                    >
                        Email Us Instead
                    </a>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="mt-10 inline-flex items-center gap-4 text-sm text-white/70"
                >
                    <span>{SITE.whatsappNumber}</span>
                    <span className="h-1 w-1 rounded-full bg-white/30" />
                    <span>{SITE.locationShort}</span>
                </motion.div>
            </div>
        </section>
    );
}
