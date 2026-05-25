import { motion } from "framer-motion";
import { buildWhatsAppLink } from "@/lib/site";

export default function FloatingWhatsApp() {
    return (
        <motion.a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noreferrer"
            data-testid="floating-whatsapp-button"
            initial={{ opacity: 0, y: 30, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4, scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 group"
            aria-label="Chat with us on WhatsApp"
        >
            <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping" />
            <span className="relative grid place-items-center h-14 w-14 md:h-16 md:w-16 rounded-full bg-[#25D366] text-white shadow-[0_12px_36px_-8px_rgba(37,211,102,0.65)] ring-4 ring-white">
                <svg
                    className="w-7 h-7 md:w-8 md:h-8"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden
                >
                    <path d="M17.6 6.32A7.85 7.85 0 0 0 12.05 4 7.94 7.94 0 0 0 4.1 11.94a7.83 7.83 0 0 0 1.14 4.08L4 20l4.07-1.21a7.96 7.96 0 0 0 3.97 1.01h.01a7.93 7.93 0 0 0 7.94-7.93 7.86 7.86 0 0 0-2.39-5.55Zm-5.55 12.2h-.01a6.6 6.6 0 0 1-3.36-.92l-.24-.14-2.42.72.72-2.36-.16-.25a6.55 6.55 0 0 1-1.01-3.5 6.59 6.59 0 0 1 6.59-6.59c1.76 0 3.41.69 4.66 1.93a6.55 6.55 0 0 1 1.93 4.67 6.59 6.59 0 0 1-6.7 6.44Zm3.62-4.94c-.2-.1-1.17-.58-1.35-.65-.18-.06-.31-.1-.45.1-.13.2-.51.65-.62.78-.12.13-.23.15-.43.05-.2-.1-.84-.31-1.6-.99-.59-.53-1-1.18-1.11-1.38-.12-.2-.01-.31.09-.41.09-.09.2-.23.3-.35.1-.12.13-.2.2-.33.06-.13.03-.25-.02-.35-.05-.1-.45-1.08-.61-1.48-.16-.39-.33-.34-.45-.34h-.39c-.13 0-.35.05-.53.25s-.7.69-.7 1.67c0 .98.72 1.93.82 2.06.1.13 1.41 2.15 3.41 3.01.48.21.85.33 1.14.42.48.15.91.13 1.26.08.39-.06 1.17-.48 1.34-.95.17-.46.17-.86.12-.95-.05-.09-.18-.14-.38-.24Z" />
                </svg>
            </span>
            <span className="hidden md:flex absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap items-center gap-2 rounded-full bg-ink text-white px-4 py-2 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Chat on WhatsApp
            </span>
        </motion.a>
    );
}
