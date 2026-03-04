import { ArrowRight, Github, Menu } from "lucide-react";
import Logo from "./Logo";
import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center px-6">
            <div className="w-full max-w-5xl bg-white/90 backdrop-blur-xl border border-slate-200/60 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.04)] h-16 px-6 flex items-center justify-between transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2.5"> 
                <div className="flex items-center gap-2.5">
                    <Logo className="w-8 h-8" />
                    <span className="font-bold text-slate-900 tracking-tight">
                        RenderScope
                    </span>
                </div>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-500">
                    <Link
                        href="/#features"
                        className="hover:text-slate-900 transition-colors"
                    >
                        Capabilities
                    </Link>
                    <Link
                        href="/#seo"
                        className="hover:text-slate-900 transition-colors"
                    >
                        SEO & Performance
                    </Link>
                    <Link
                        href="/#faq"
                        className="hover:text-slate-900 transition-colors"
                    >
                        FAQ
                    </Link>
                    <Link
                        href="/support"
                        className="hover:text-slate-900 transition-colors"
                    >
                        Support
                    </Link>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                    <Link
                        href="https://github.com/dsouravcom/RenderScope"
                        target="_blank"
                        rel="noreferrer"
                        className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
                    >
                        <Github size={18} />
                    </Link>
                    <Link
                        href="#download"
                        className="hidden sm:flex items-center gap-2 px-5 py-2 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-all hover:pr-4 group"
                    >
                        <span>Get Extension</span>
                        <ArrowRight
                            size={14}
                            className="group-hover:translate-x-0.5 transition-transform"
                        />
                    </Link>

                    {/* Mobile Menu Toggle (Visual Only) */}
                    <button className="md:hidden p-2 text-slate-600">
                        <Menu size={24} />
                    </button>
                </div>
            </div>
        </nav>
    );
}
