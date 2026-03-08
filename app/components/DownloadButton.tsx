"use client";

import { Chrome } from "lucide-react";
import { useEffect, useState } from "react";
import Firefox from "@/public/firefox.svg";
import Image from "next/image";

interface DownloadButtonProps {
    className?: string;
}

export default function DownloadButton({ className }: DownloadButtonProps) {
    const [browser, setBrowser] = useState<"chrome" | "firefox">("chrome");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const userAgent = navigator.userAgent.toLowerCase();
        if (userAgent.includes("firefox")) {
            setBrowser("firefox");
        }
    }, []);

    const link =
        browser === "firefox"
            ? "https://addons.mozilla.org/en-US/firefox/addon/renderscope-ssr-vs-csr-viewer/" // Update with actual Firefox extension URL once available
            : "https://chromewebstore.google.com/detail/renderscope-ssr-vs-csr-vi/mofkdhhgajbankkidmhfffgggkmoglle";

    const text = browser === "firefox" ? "Add to Firefox" : "Add to Chrome";

    // Show default chrome button before hydration to ensure SSR matches and button isn't hidden
    if (!mounted) {
        return (
            <a
                href="https://chromewebstore.google.com/detail/renderscope-ssr-vs-csr-vi/mofkdhhgajbankkidmhfffgggkmoglle"
                target="_blank"
                rel="noreferrer"
                className={className}
            >
                <Chrome size={20} className="text-emerald-400" />
                <span>Add to Chrome</span>
            </a>
        );
    }

    return (
        <a href={link} target="_blank" rel="noreferrer" className={className}>
            {browser === "firefox" ? (
                <Image src={Firefox} alt="Firefox" width={20} height={20} className="w-5 h-5" />
            ) : (
                <Chrome size={20} className="text-emerald-400" />
            )}
            <span>{text}</span>
        </a>
    );
}
