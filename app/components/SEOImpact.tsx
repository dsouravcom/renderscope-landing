import { AlertCircle, CheckCircle, FileCode, Search } from "lucide-react";

export default function SEOImpact() {
    return (
        <section id="seo" className="py-24 px-6 max-w-300 mx-auto">
            <div className="text-center mb-20">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-6">
                    Don't fly blind on{" "}
                    <span className="text-emerald-600">SEO.</span>
                </h2>
                <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                    Search engines and social crawlers rely on your initial
                    server response. If your content isn't visible without
                    JavaScript, you are losing traffic.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-slate-50 rounded-[3rem] p-8 md:p-12 border border-slate-100">
                {/* The Problem */}
                <div className="space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold uppercase tracking-wider">
                        <AlertCircle size={14} /> The Trap
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900">
                        The "Empty Shell" Problem
                    </h3>
                    <p className="text-slate-600 leading-relaxed font-light">
                        Modern SPAs often serve a blank "Loading..." state while
                        waiting for JavaScript. If social bots or search
                        crawlers hit your site before the bundle executes, they
                        see (and index) absolutely nothing.
                    </p>

                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-red-100 mt-8 relative overflow-hidden">
                        {/* Do not render graphic elements here, keep it text based for clarity */}
                        <div className="space-y-3 font-mono text-sm">
                            <div className="flex gap-4 opacity-50">
                                <span className="text-slate-400">01</span>
                                <span className="text-purple-400">
                                    &lt;body&gt;
                                </span>
                            </div>
                            <div className="flex gap-4 bg-red-50 -mx-6 px-6 border-l-4 border-red-500 py-1">
                                <span className="text-red-300">02</span>
                                <span className="text-slate-800">
                                    &lt;div id="root"&gt;&lt;/div&gt;
                                </span>
                            </div>
                            <div className="flex gap-4 opacity-50">
                                <span className="text-slate-400">03</span>
                                <span className="text-blue-400">
                                    &lt;script src="bundle.js"&gt;...
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* The Solution */}
                <div className="space-y-6 md:pl-8 md:border-l border-slate-200">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wider">
                        <CheckCircle size={14} /> The Check
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900">
                        True Server View
                    </h3>
                    <p className="text-slate-600 leading-relaxed font-light">
                        RenderScope instantly strips away the client-side layer.
                        It helps you verify if your critical headings, product
                        descriptions, and metadata are actually present in the
                        initial HTML payload that bots rely on.
                    </p>

                    <ul className="space-y-4 mt-6">
                        <li className="flex items-start gap-3">
                            <div className="p-2 rounded-lg bg-emerald-100 text-emerald-600 mt-0.5">
                                <Search size={18} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-900 text-sm">
                                    Social Preview Safety
                                </h4>
                                <p className="text-slate-500 text-xs mt-1">
                                    Ensure your OG images and titles load for
                                    Twitter/LinkedIn bots that don't execute JS.
                                </p>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <div className="p-2 rounded-lg bg-emerald-100 text-emerald-600 mt-0.5">
                                <FileCode size={18} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-900 text-sm">
                                    Content Indexing
                                </h4>
                                <p className="text-slate-500 text-xs mt-1">
                                    Confirm that your main keywords are visible
                                    in the source, not just injected by React
                                    later.
                                </p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
}
