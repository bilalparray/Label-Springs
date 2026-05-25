import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import { buildWhatsAppLink, SITE } from "@/lib/site";

const NAV_LINKS = [
    { label: "Why Us", href: "#why" },
    { label: "Industries", href: "#industries" },
    { label: "Process", href: "#process" },
    { label: "Showcase", href: "#showcase" },
    { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            data-testid="site-navbar"
            className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
                scrolled
                    ? "glass border-b border-white/40 py-3"
                    : "bg-transparent py-5"
            }`}
        >
            <nav className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
                <a
                    href="#top"
                    data-testid="brand-logo"
                    className="flex items-center gap-2 group"
                >
                    <span className="relative h-9 w-9 rounded-full bg-gradient-to-br from-aqua to-aqua-dark grid place-items-center shadow-[0_4px_16px_rgba(0,123,143,0.35)]">
                        <span className="font-display text-white text-lg leading-none">
                            L
                        </span>
                        <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-gold ring-2 ring-white" />
                    </span>
                    <div className="flex flex-col leading-tight">
                        <span className="font-display text-[19px] tracking-tight">
                            {SITE.brand}
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.28em] text-muted -mt-0.5">
                            Premium Labels
                        </span>
                    </div>
                </a>

                <ul className="hidden lg:flex items-center gap-9 text-sm text-ink/80">
                    {NAV_LINKS.map((l) => (
                        <li key={l.href}>
                            <a
                                href={l.href}
                                data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                                className="relative py-2 hover:text-aqua transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-aqua hover:after:w-full after:transition-all after:duration-300"
                            >
                                {l.label}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="hidden lg:flex items-center gap-3">
                    <a
                        href={buildWhatsAppLink()}
                        target="_blank"
                        rel="noreferrer"
                        data-testid="nav-cta-quote"
                        className="inline-flex items-center gap-2 rounded-full bg-ink text-cream px-5 py-2.5 text-sm font-medium hover:bg-aqua transition-colors duration-300"
                    >
                        <MessageCircle className="w-4 h-4" />
                        Get Quote
                    </a>
                </div>

                <button
                    data-testid="mobile-menu-toggle"
                    onClick={() => setOpen((v) => !v)}
                    aria-label="Toggle menu"
                    className="lg:hidden grid place-items-center h-10 w-10 rounded-full border border-ink/10 bg-white/60"
                >
                    {open ? (
                        <X className="w-5 h-5" />
                    ) : (
                        <Menu className="w-5 h-5" />
                    )}
                </button>
            </nav>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25 }}
                        className="lg:hidden glass mx-4 mt-3 rounded-2xl p-4 border border-white/50"
                        data-testid="mobile-menu"
                    >
                        <ul className="flex flex-col gap-1">
                            {NAV_LINKS.map((l) => (
                                <li key={l.href}>
                                    <a
                                        href={l.href}
                                        onClick={() => setOpen(false)}
                                        className="block px-4 py-3 rounded-xl hover:bg-aqua/10"
                                    >
                                        {l.label}
                                    </a>
                                </li>
                            ))}
                            <li className="pt-2">
                                <a
                                    href={buildWhatsAppLink()}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="block text-center rounded-full bg-aqua text-white px-5 py-3 font-medium"
                                >
                                    Get Quote on WhatsApp
                                </a>
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
