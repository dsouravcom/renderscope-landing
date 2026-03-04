import type { Metadata } from "next";
import FAQ from "./components/FAQ";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Philosophy from "./components/Philosophy";
import SEOImpact from "./components/SEOImpact";

export const metadata: Metadata = {
    title: "RenderScope | See exactly what bots and crawlers see",
    description:
        "An elegant, minimalistic browser extension to instantly view Server-Side and Client-Side rendering states of any modern web application. Essential for Next.js, Nuxt, and React developers testing SEO.",
    keywords: [
        "Next.js extension",
        "React developer tools",
        "SEO auditing",
        "Server Side Rendering checker",
        "Client Side Rendering",
        "browser extension",
        "RenderScope",
        "technical seo",
        "javascript seo",
    ],
    authors: [{ name: "Sourav Dutta", url: "https://sourav.dev" }],
    creator: "Sourav Dutta",
    publisher: "RenderScope",
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://renderscope.dsourav.com",
        title: "RenderScope | See exactly what bots and crawlers see",
        description:
            "Debug SEO issues instantly. View Server-Side vs Client-Side rendering states side-by-side for any website.",
        siteName: "RenderScope",
        images: [
            {
                url: "https://res.cloudinary.com/dzjujoqyi/image/upload/v1772648544/render-scope/og-image.png",
                width: 1200,
                height: 630,
                alt: "RenderScope Preview",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "RenderScope | See exactly what bots and crawlers see",
        description:
            "Debug SEO issues instantly. View Server-Side vs Client-Side rendering states side-by-side.",
        images: ["https://res.cloudinary.com/dzjujoqyi/image/upload/v1772648544/render-scope/og-image.png"],
        creator: "@souravdotdev",
    },
    alternates: {
        canonical: "/",
    },
    icons: {
        icon: [
            { url: '/icon0.svg', type: 'image/svg+xml' },
            { url: '/icon1.png', type: 'image/png' },
            { url: '/web-app-manifest-192x192.png', sizes: '192x192', type: 'image/png' },
            { url: '/web-app-manifest-512x512.png', sizes: '512x512', type: 'image/png' },
        ],
        apple: [
            { url: '/apple-icon.png' },
        ],
    },
    // Replace with your actual domain when deploying
    metadataBase: new URL("https://renderscope.dsourav.com"),
};

export default function Home() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "RenderScope",
        operatingSystem: "Chrome, Edge, Brave",
        applicationCategory: "DeveloperApplication",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
        description:
            "An elegant browser extension to instantly view Server-Side and Client-Side rendering states side-by-side.",
        author: {
            "@type": "Person",
            name: "Sourav Dutta",
            url: "https://sourav.dev",
        },
        downloadUrl: "https://chrome.google.com/webstore",
    };

    return (
        <main className="min-h-screen relative overflow-hidden font-sans bg-[#fcfdfd] text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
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
