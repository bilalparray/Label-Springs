import { Instagram, Linkedin, Facebook, Mail, MapPin } from "lucide-react";
import { buildWhatsAppLink, SITE } from "@/lib/site";

const FOOTER_LINKS = [
    {
        title: "Company",
        items: [
            { label: "Why Label Springs", href: "#why" },
            { label: "Industries", href: "#industries" },
            { label: "Process", href: "#process" },
            { label: "Showcase", href: "#showcase" },
        ],
    },
    {
        title: "Resources",
        items: [
            { label: "FAQ", href: "#faq" },
            { label: "WhatsApp Us", href: buildWhatsAppLink(), external: true },
            { label: `Email — ${SITE.email}`, href: `mailto:${SITE.email}`, external: true },
        ],
    },
];

export default function Footer() {
    return (
        <footer
            data-testid="site-footer"
            className="bg-ink text-cream/85 pt-20 pb-10"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="grid lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-5">
                        <div className="flex items-center gap-2">
                            <span className="relative h-10 w-10 rounded-full bg-gradient-to-br from-aqua to-aqua-dark grid place-items-center">
                                <span className="font-display text-white text-lg">
                                    L
                                </span>
                                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-gold ring-2 ring-ink" />
                            </span>
                            <div>
                                <div className="font-display text-2xl text-white">
                                    {SITE.brand}
                                </div>
                                <div className="text-[10px] uppercase tracking-[0.28em] text-cream/55 -mt-0.5">
                                    Premium Custom Labels
                                </div>
                            </div>
                        </div>
                        <p className="mt-6 max-w-md text-cream/65 leading-relaxed">
                            Srinagar's premium custom water-bottle label studio.
                            Helping hotels, restaurants, cafés & weddings make
                            every bottle a brand moment.
                        </p>

                        <div className="mt-7 space-y-3 text-sm">
                            <a
                                href={buildWhatsAppLink()}
                                target="_blank"
                                rel="noreferrer"
                                data-testid="footer-whatsapp"
                                className="flex items-center gap-3 text-cream/85 hover:text-gold transition-colors"
                            >
                                <span className="h-8 w-8 rounded-full bg-white/5 grid place-items-center">
                                    <svg
                                        className="w-4 h-4"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                    >
                                        <path d="M17.6 6.32A7.85 7.85 0 0 0 12.05 4 7.94 7.94 0 0 0 4.1 11.94a7.83 7.83 0 0 0 1.14 4.08L4 20l4.07-1.21a7.96 7.96 0 0 0 3.97 1.01h.01a7.93 7.93 0 0 0 7.94-7.93 7.86 7.86 0 0 0-2.39-5.55Zm-5.55 12.2h-.01a6.6 6.6 0 0 1-3.36-.92l-.24-.14-2.42.72.72-2.36-.16-.25a6.55 6.55 0 0 1-1.01-3.5 6.59 6.59 0 0 1 6.59-6.59c1.76 0 3.41.69 4.66 1.93a6.55 6.55 0 0 1 1.93 4.67 6.59 6.59 0 0 1-6.7 6.44Zm3.62-4.94c-.2-.1-1.17-.58-1.35-.65-.18-.06-.31-.1-.45.1-.13.2-.51.65-.62.78-.12.13-.23.15-.43.05-.2-.1-.84-.31-1.6-.99-.59-.53-1-1.18-1.11-1.38-.12-.2-.01-.31.09-.41.09-.09.2-.23.3-.35.1-.12.13-.2.2-.33.06-.13.03-.25-.02-.35-.05-.1-.45-1.08-.61-1.48-.16-.39-.33-.34-.45-.34h-.39c-.13 0-.35.05-.53.25s-.7.69-.7 1.67c0 .98.72 1.93.82 2.06.1.13 1.41 2.15 3.41 3.01.48.21.85.33 1.14.42.48.15.91.13 1.26.08.39-.06 1.17-.48 1.34-.95.17-.46.17-.86.12-.95-.05-.09-.18-.14-.38-.24Z" />
                                    </svg>
                                </span>
                                {SITE.whatsappNumber}
                            </a>
                            <a
                                href={`mailto:${SITE.email}`}
                                data-testid="footer-email"
                                className="flex items-center gap-3 text-cream/85 hover:text-gold transition-colors"
                            >
                                <span className="h-8 w-8 rounded-full bg-white/5 grid place-items-center">
                                    <Mail className="w-4 h-4" />
                                </span>
                                {SITE.email}
                            </a>
                            <div className="flex items-center gap-3 text-cream/85">
                                <span className="h-8 w-8 rounded-full bg-white/5 grid place-items-center">
                                    <MapPin className="w-4 h-4" />
                                </span>
                                {SITE.locationLong}
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-7 grid sm:grid-cols-2 gap-10">
                        {FOOTER_LINKS.map((g) => (
                            <div key={g.title}>
                                <div className="text-overline text-gold/90 mb-5">
                                    {g.title}
                                </div>
                                <ul className="space-y-3">
                                    {g.items.map((it) => (
                                        <li key={it.label}>
                                            <a
                                                href={it.href}
                                                target={
                                                    it.external
                                                        ? "_blank"
                                                        : undefined
                                                }
                                                rel={
                                                    it.external
                                                        ? "noreferrer"
                                                        : undefined
                                                }
                                                className="text-cream/75 hover:text-gold transition-colors"
                                            >
                                                {it.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-cream/55">
                    <div>
                        © {new Date().getFullYear()} {SITE.brand}. Crafted in
                        Srinagar.
                    </div>
                    <div className="flex items-center gap-3">
                        {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                            <a
                                key={i}
                                href="#"
                                aria-label="social link"
                                data-testid={`social-link-${i}`}
                                className="h-9 w-9 rounded-full border border-white/15 grid place-items-center hover:border-gold hover:text-gold transition-colors"
                            >
                                <Icon className="w-4 h-4" />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
