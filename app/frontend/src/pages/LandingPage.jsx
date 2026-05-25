import Navbar from "@/sections/Navbar";
import Hero from "@/sections/Hero";
import TrustedBy from "@/sections/TrustedBy";
import WhyUs from "@/sections/WhyUs";
import BeforeAfter from "@/sections/BeforeAfter";
import Industries from "@/sections/Industries";
import Process from "@/sections/Process";
import Showcase from "@/sections/Showcase";
import Testimonials from "@/sections/Testimonials";
import FAQ from "@/sections/FAQ";
import CTASection from "@/sections/CTASection";
import Footer from "@/sections/Footer";
import FloatingWhatsApp from "@/sections/FloatingWhatsApp";

export default function LandingPage() {
    return (
        <main
            data-testid="landing-page"
            className="min-h-screen bg-cream text-ink antialiased"
        >
            <Navbar />
            <Hero />
            <TrustedBy />
            <WhyUs />
            <BeforeAfter />
            <Industries />
            <Process />
            <Showcase />
            <Testimonials />
            <FAQ />
            <CTASection />
            <Footer />
            <FloatingWhatsApp />
        </main>
    );
}
