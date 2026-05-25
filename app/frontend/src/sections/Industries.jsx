import { motion } from "framer-motion";

const INDUSTRIES = [
    {
        name: "Hotels",
        img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1100&q=85",
        note: "In-room amenity & lobby service",
    },
    {
        name: "Restaurants",
        img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1100&q=85",
        note: "Table service with character",
    },
    {
        name: "Cafés",
        img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1100&q=85",
        note: "Indie aesthetic, takeaway ready",
    },
    {
        name: "Weddings",
        img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1100&q=85",
        note: "Personalised for the big day",
    },
    {
        name: "Corporate Events",
        img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1100&q=85",
        note: "Conferences, summits, launches",
    },
    {
        name: "Resorts",
        img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1100&q=85",
        note: "Spa, suite & welcome packs",
    },
];

export default function Industries() {
    return (
        <section
            id="industries"
            data-testid="industries-section"
            className="py-24 md:py-32 bg-cream"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
                    <div>
                        <p className="text-overline text-aqua mb-4">
                            Industries we serve
                        </p>
                        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.05] max-w-2xl">
                            Crafted for the world of
                            <span className="italic text-aqua"> hospitality.</span>
                        </h2>
                    </div>
                    <p className="text-muted max-w-md text-base md:text-lg">
                        From boutique cafés to five-star resorts — we tailor
                        labels, finishes, and quantities to fit your category.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                    {INDUSTRIES.map((ind, i) => (
                        <motion.div
                            key={ind.name}
                            data-testid={`industry-card-${ind.name.toLowerCase().replace(/\s+/g, "-")}`}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ delay: i * 0.07, duration: 0.6 }}
                            className="group relative overflow-hidden rounded-3xl h-[340px] ring-1 ring-ink/5 cursor-pointer"
                        >
                            <img
                                src={ind.img}
                                alt={ind.name}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />
                            <div className="absolute inset-0 p-7 flex flex-col justify-end text-white">
                                <div className="text-overline text-gold opacity-90">
                                    {ind.note}
                                </div>
                                <h3 className="mt-2 font-display text-3xl md:text-[34px] leading-tight">
                                    {ind.name}
                                </h3>
                                <div className="mt-3 h-px w-10 bg-gold transition-all duration-500 group-hover:w-24" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
