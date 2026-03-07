import { Check, Chrome } from "lucide-react";
import BrowserMockup from "./BrowserMockup";

export default function Hero() {
    return (
        <section className="pt-44 lg:pt-56 pb-24 px-6 sm:px-12 max-w-350 mx-auto relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-150 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-emerald-50/50 via-slate-50/0 to-transparent -z-10"></div>

            <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-20 z-10 relative">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 mb-8 shadow-sm hover:shadow-md transition-all cursor-default">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
                        Version 1.0 Now Live
                    </span>
                </div>

                <h1 className="text-5xl sm:text-7xl font-bold tracking-tighter text-slate-900 mb-8">
                    See exactly what <br />
                    <span className="bg-linear-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
                        bots and crawlers see.
                    </span>
                </h1>

                <p className="text-xl text-slate-600 font-light leading-relaxed max-w-2xl mb-10">
                    Your browser runs JavaScript instantly, hiding the truth.
                    <strong> RenderScope</strong> reveals the raw server-side
                    rendered content, so you can debug what search engines
                    actually index.
                </p>
                <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                    <a
                        href="https://chromewebstore.google.com/detail/renderscope-ssr-vs-csr-vi/mofkdhhgajbankkidmhfffgggkmoglle"
                        target="_blank"
                        rel="noreferrer"
                        className="w-full sm:w-auto flex items-center justify-center gap-2.5 h-14 px-8 rounded-full bg-slate-900 text-white font-medium hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 hover:-translate-y-1"
                    >
                        <Chrome size={20} className="text-emerald-400" />
                        <span>Add to Chrome</span>
                    </a>
                    <a
                        href="#how-it-works"
                        className="w-full sm:w-auto flex items-center justify-center gap-2 h-14 px-8 rounded-full bg-white border border-slate-200 text-slate-700 font-medium hover:border-slate-300 hover:bg-slate-50 transition-all"
                    >
                        How it works
                    </a>
                </div>

                <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-slate-500">
                    <span className="flex items-center gap-2">
                        <Check size={16} className="text-emerald-500" /> Private
                        by default
                    </span>
                    <span className="flex items-center gap-2">
                        <Check size={16} className="text-emerald-500" /> Open
                        Source
                    </span>
                    <span className="flex items-center gap-2">
                        <Check size={16} className="text-emerald-500" /> 0ms
                        Latency
                    </span>
                </div>
            </div>

            {/* Mockup Container */}
            <div className="relative w-full max-w-300 mx-auto">
                {/* Glow effect behind mockup */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-full bg-linear-to-b from-emerald-100/20 to-transparent blur-3xl -z-10"></div>

                <BrowserMockup />
            </div>
        </section>
    );
}
