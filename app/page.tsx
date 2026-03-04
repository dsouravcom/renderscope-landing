import FAQ from "./components/FAQ";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Philosophy from "./components/Philosophy";
import SEOImpact from "./components/SEOImpact";

export const metadata = {
    title: "RenderScope | See what the browser sees.",
    description:
        "An elegant, minimalistic browser extension to instantly view Server-Side and Client-Side rendering states of any modern web application. Essential for Next.js, Nuxt, and React developers. Optimize your SEO seamlessly.",
    keywords:
        "Next.js extension, React developer tools, SEO auditing, Server Side Rendering checker, Client Side Rendering, browser extension, RenderScope",
};

export default function Home() {
    return (
        <main className="min-h-screen relative overflow-hidden font-sans bg-[#fcfdfd] text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
            <Navbar />
            <Hero />
            <Philosophy />
            <Features />
            <SEOImpact />
            <FAQ />
            <Footer />
        </main>
    );
}
