import { Chrome, Github } from "lucide-react";
import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
    return (
        <footer className="pt-24 pb-8 px-6 bg-slate-50 border-t border-slate-200">
            {/* Massive CTA Section */}
            <div
                id="download"
                className="max-w-4xl mx-auto text-center mb-24 relative"
            >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-full bg-emerald-400/20 blur-[100px] rounded-full -z-10"></div>

                <h2 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight mb-8">
                    Ready to debug <br />
                    with clarity?
                </h2>
                <p className="text-xl text-slate-500 mb-10 max-w-lg mx-auto">
                    Join thousands of sophisticated developers using RenderScope
                    to perfect their rendering strategy.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                        href="https://chromewebstore.google.com/detail/renderscope-ssr-vs-csr-vi/mofkdhhgajbankkidmhfffgggkmoglle"
                        className="w-full sm:w-auto h-14 px-8 rounded-full bg-slate-900 text-white flex items-center justify-center gap-3 font-medium hover:scale-105 transition-transform shadow-xl shadow-slate-900/10"
                    >
                        <Chrome size={20} className="text-emerald-400" /> Add to
                        Chrome
                    </a>
                    <a
                        href="https://github.com/dsouravcom/RenderScope"
                        className="w-full sm:w-auto h-14 px-8 rounded-full bg-white border border-slate-200 text-slate-900 flex items-center justify-center gap-3 font-medium hover:border-slate-300 transition-colors"
                    >
                        <Github size={20} /> Star on GitHub
                    </a>
                </div>
            </div>

            {/* Bottom Footer Links */}
            <div className="max-w-350 mx-auto border-t border-slate-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                    <Logo className="w-6 h-6" />
                    <span className="font-semibold text-slate-700">
                        RenderScope
                    </span>
                </div>

                <div className="flex gap-6">
                    <Link
                        href="/privacy"
                        className="hover:text-slate-900 transition-colors"
                    >
                        Privacy
                    </Link>
                    <Link
                        href="/support"
                        className="hover:text-slate-900 transition-colors"
                    >
                        Support
                    </Link>
                    <Link
                        href="https://x.com/souravdotdev"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-slate-900 transition-colors"
                    >
                        Twitter
                    </Link>
                </div>

                <p>
                    © {new Date().getFullYear()}{" "}
                    <Link href="https://sourav.dev">Sourav Dutta</Link>.
                </p>
            </div>
        </footer>
    );
}
