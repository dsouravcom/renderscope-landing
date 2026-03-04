import { Code2, Eye, ShieldCheck, Zap } from "lucide-react";

export default function Features() {
    return (
        <section
            id="features"
            className="py-32 px-6 sm:px-12 max-w-350 mx-auto bg-[#fcfdfd]"
        >
            <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
                <div className="max-w-2xl">
                    <span className="text-emerald-600 font-semibold tracking-wider text-sm uppercase mb-4 block">
                        Why RenderScope?
                    </span>
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
                        Precision tooling for <br />
                        modern frontends.
                    </h2>
                </div>
                <p className="max-w-md text-slate-500 text-lg font-light leading-relaxed">
                    Build with confidence knowing exactly how your Next.js,
                    Nuxt, or Remix application hydrates in the wild.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Feature 1 */}
                <div className="p-8 rounded-3xl bg-white border border-slate-100 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-colors">
                        <Eye size={20} className="text-white" />
                    </div>
                    <h3 className="text-lg font-bold mb-3 text-slate-900">
                        Bot's Eye View
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed">
                        Instantly toggle to see content exactly as search engine
                        crawlers and social bots see it without hydration.
                    </p>
                </div>

                {/* Feature 2 */}
                <div className="p-8 rounded-3xl bg-white border border-slate-100 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-colors">
                        <ShieldCheck size={20} className="text-white" />
                    </div>
                    <h3 className="text-lg font-bold mb-3 text-slate-900">
                        100% Private
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed">
                        No data collection. No analytics. Your code and your
                        browsing history never leave your device.
                    </p>
                </div>

                {/* Feature 3 */}
                <div className="p-8 rounded-3xl bg-white border border-slate-100 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-colors">
                        <Code2 size={20} className="text-white" />
                    </div>
                    <h3 className="text-lg font-bold mb-3 text-slate-900">
                        Open Source
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed">
                        Transparency is key for developer tools. Audit the code
                        yourself on GitHub and contribute.
                    </p>
                </div>

                {/* Feature 4 */}
                <div className="p-8 rounded-3xl bg-white border border-slate-100 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-colors">
                        <Zap size={20} className="text-white" />
                    </div>
                    <h3 className="text-lg font-bold mb-3 text-slate-900">
                        Zero Config
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed">
                        Works with any website or framework out of the box. No
                        npm packages to install or configure.
                    </p>
                </div>
            </div>
        </section>
    );
}
