"use client";

import { motion } from "framer-motion";
import {
    Check,
    Github,
    Monitor,
    Moon,
    RefreshCw,
    Smartphone,
    Tablet,
} from "lucide-react";
import Logo from "./Logo";

// Functional component for the "Page Content" to be reused in both panes
// This mimics the actual landing page design inside the mockup
const MockPageContent = ({ isHydrated = false }: { isHydrated?: boolean }) => (
    <div
        className={`w-full h-full flex flex-col p-8 sm:p-12 items-center text-center select-none relative ${isHydrated ? "bg-linear-to-b from-white via-white to-emerald-50/20" : ""}`}
    >
        {/* Decorative Grid Background for Hydrated State */}
        {isHydrated && (
            <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[16px_16px] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>
        )}

        {/* Mock Content Wrapper to center vertically */}
        <div className="flex flex-col items-center w-full max-w-lg mt-8 relative z-10">
            {/* Mock Navbar */}
            <div
                className={`w-full flex items-center justify-between mb-24 transition-all duration-1000 ${isHydrated ? "opacity-100 translate-y-0" : "opacity-40 translate-y-2"}`}
            >
                <div className="flex items-center gap-2">
                    <div
                        className={`w-8 h-8 rounded-xl ${isHydrated ? "bg-slate-900 ring-4 ring-slate-100" : "bg-slate-200"} flex items-center justify-center shadow-lg transition-all duration-1000`}
                    >
                        {/* Simple geometric logo representation */}
                        {isHydrated && (
                            <Logo className="w-4 h-4 text-emerald-400" />
                        )}
                    </div>
                    {isHydrated ? (
                        <span className="text-sm font-extrabold text-slate-900 tracking-tight">
                            RenderScope
                        </span>
                    ) : (
                        <div className="h-4 w-24 bg-slate-200 rounded"></div>
                    )}
                </div>

                <div className="hidden sm:flex gap-6 text-[10px] uppercase tracking-wider font-bold text-slate-500">
                    {isHydrated ? (
                        <>
                            <span className="hover:text-emerald-600 transition-colors cursor-pointer">
                                Capabilities
                            </span>
                            <span className="hover:text-emerald-600 transition-colors cursor-pointer">
                                SEO
                            </span>
                            <span className="hover:text-emerald-600 transition-colors cursor-pointer">
                                Pricing
                            </span>
                        </>
                    ) : (
                        <>
                            <div className="h-2 w-16 bg-slate-100 rounded"></div>
                            <div className="h-2 w-20 bg-slate-100 rounded"></div>
                            <div className="h-2 w-8 bg-slate-100 rounded"></div>
                        </>
                    )}
                </div>

                <div className="flex items-center gap-3">
                    {isHydrated ? (
                        <div className="px-3 py-1.5 bg-slate-900 text-white rounded-full text-[10px] font-bold shadow-lg shadow-emerald-900/10 flex items-center gap-1.5 hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 cursor-pointer">
                            <Github size={10} />
                            <span>Star on GitHub</span>
                        </div>
                    ) : (
                        <div className="h-7 w-28 bg-slate-200 rounded-full"></div>
                    )}
                </div>
            </div>

            {/* Mock Hero Content */}
            {isHydrated ? (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-emerald-100 mb-8 shadow-[0_2px_10px_-4px_rgba(16,185,129,0.2)] hover:border-emerald-200 transition-colors cursor-default">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-[9px] font-bold text-slate-600 uppercase tracking-wider">
                        v1.2 Available
                    </span>
                </div>
            ) : (
                <div className="h-6 w-32 bg-slate-100 rounded-full mb-8"></div>
            )}

            {isHydrated ? (
                <h3 className="text-4xl sm:text-5xl font-black text-slate-900 mb-6 tracking-tighter leading-[1.05] drop-shadow-sm selection:bg-emerald-100">
                    See exactly what <br />
                    <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-500 via-teal-500 to-cyan-500 animate-gradient-x">
                        bots and crawlers see.
                    </span>
                </h3>
            ) : (
                <div className="flex flex-col items-center gap-4 mb-12 w-full">
                    <div className="h-10 w-3/4 bg-slate-200 rounded-lg"></div>
                    <div className="h-10 w-1/2 bg-slate-200 rounded-lg"></div>
                </div>
            )}

            {isHydrated ? (
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-md mb-10 font-medium mx-auto">
                    Your browser runs{" "}
                    <span className="bg-emerald-50 text-emerald-700 px-1 py-0.5 rounded font-bold border border-emerald-100">
                        JavaScript instantly
                    </span>
                    , hiding the truth. RenderScope reveals the raw server-side
                    rendered content, so you can debug what search engines
                    actually index.
                </p>
            ) : (
                <div className="flex flex-col items-center gap-2 mb-14 w-full max-w-sm">
                    <div className="h-3 w-full bg-slate-100 rounded"></div>
                    <div className="h-3 w-5/6 bg-slate-100 rounded"></div>
                    <div className="h-3 w-4/5 bg-slate-100 rounded"></div>
                </div>
            )}

            <div className="flex gap-4 w-full justify-center mb-12">
                {isHydrated ? (
                    <>
                        <div className="h-11 pl-5 pr-6 bg-slate-900 rounded-full flex items-center justify-center gap-2.5 text-[11px] text-white font-bold shadow-xl shadow-slate-900/20 hover:shadow-slate-900/40 hover:-translate-y-0.5 transition-all cursor-pointer group">
                            <div className="p-1 rounded bg-slate-800 border border-slate-700 group-hover:bg-slate-700 transition-colors">
                                <Logo className="w-3 h-3 text-emerald-400 group-hover:scale-110 transition-transform" />
                            </div>
                            <span>Add to Chrome</span>
                        </div>
                        <div className="h-11 px-6 border border-slate-200/60 bg-white rounded-full flex items-center justify-center text-[11px] text-slate-600 font-bold shadow-sm hover:bg-slate-50 hover:border-slate-300 transition-all cursor-pointer">
                            How it works
                        </div>
                    </>
                ) : (
                    <>
                        <div className="h-10 w-32 bg-slate-200 rounded-full"></div>
                        <div className="h-10 w-28 bg-slate-100 rounded-full border border-slate-200"></div>
                    </>
                )}
            </div>

            <div
                className={`flex gap-6 text-[10px] text-slate-400 font-medium justify-center whitespace-nowrap pt-8 border-t border-slate-100 w-full max-w-xs transition-all duration-1000 ${isHydrated ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
                <span className="flex items-center gap-1.5">
                    <div className="bg-emerald-100 text-emerald-600 rounded-full p-0.5">
                        <Check size={8} strokeWidth={3} />
                    </div>{" "}
                    <span className="text-slate-500 font-semibold">
                        Private
                    </span>
                </span>
                <span className="flex items-center gap-1.5">
                    <div className="bg-emerald-100 text-emerald-600 rounded-full p-0.5">
                        <Check size={8} strokeWidth={3} />
                    </div>{" "}
                    <span className="text-slate-500 font-semibold">
                        Open Source
                    </span>
                </span>
            </div>
        </div>
    </div>
);

export default function BrowserMockup() {
    return (
        <div className="w-full relative z-10 px-2 sm:px-6 md:px-0 perspective-1000 mt-12">
            {/* Main Container - The Mockup Window */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full max-w-325 mx-auto bg-white rounded-2xl shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] border border-slate-200/60 p-2 sm:p-4 ring-1 ring-slate-900/5 group"
            >
                {/* Top Browser Bar (Address & Controls) */}
                <div className="bg-slate-50/50 rounded-xl mb-4 flex flex-col sm:flex-row items-center px-2 py-2 sm:px-4 gap-4 border border-slate-100 transition-colors group-hover:border-slate-200 duration-500">
                    {/* Left: Brand/Logo Area */}
                    <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
                        <div className="flex items-center gap-2 group/brand cursor-pointer">
                            <div className="w-8 h-8 bg-[#0F172A] rounded-lg flex items-center justify-center shadow-lg shadow-slate-200 group-hover/brand:scale-105 transition-transform">
                                <Logo className="w-5 h-5 text-emerald-400" />
                            </div>
                            <span className="font-bold text-slate-900 text-sm hidden lg:block tracking-tight group-hover/brand:text-emerald-700 transition-colors">
                                RenderScope
                            </span>
                        </div>
                        {/* Mobile Only controls */}
                        <div className="flex sm:hidden gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                            <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                            <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                        </div>
                    </div>

                    {/* Center: Address Bar */}
                    <div className="flex-1 w-full sm:w-auto h-10 bg-white rounded-lg border border-slate-200 shadow-sm flex items-center px-4 gap-3 text-xs text-slate-500 transition-all hover:border-slate-300 hover:shadow-md group/url cursor-text">
                        <Monitor
                            size={14}
                            className="text-slate-400 group-hover/url:text-emerald-500 transition-colors"
                        />
                        <span className="flex-1 font-mono text-center tracking-wide text-slate-600 selection:bg-emerald-100">
                            http://localhost:3000/
                        </span>
                        <RefreshCw
                            size={14}
                            className="text-slate-300 group-hover/url:text-slate-600 transition-colors"
                        />
                    </div>

                    {/* Right: Tools */}
                    <div className="hidden sm:flex items-center gap-3 justify-end w-auto">
                        <div className="flex p-1 bg-white rounded-lg border border-slate-100 shadow-sm">
                            <div className="p-1.5 bg-slate-50 rounded text-emerald-600 border border-slate-100 shadow-sm">
                                <Monitor size={16} />
                            </div>
                            <div className="p-1.5 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors">
                                <Tablet size={16} />
                            </div>
                            <div className="p-1.5 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors">
                                <Smartphone size={16} />
                            </div>
                        </div>
                        <div className="w-9 h-9 rounded-lg hover:bg-slate-50 flex items-center justify-center text-slate-400 cursor-pointer transition-colors border border-transparent hover:border-slate-200">
                            <RefreshCw size={16} />
                        </div>
                        <div className="w-9 h-9 rounded-lg hover:bg-slate-50 flex items-center justify-center text-slate-400 cursor-pointer transition-colors border border-transparent hover:border-slate-200">
                            <Moon size={16} />
                        </div>
                    </div>
                </div>

                {/* Split View Content Area */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 min-h-150 bg-slate-50/30 rounded-xl p-4 border border-slate-100/50 relative overflow-hidden">
                    {/* Background grid for main container */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-size-[24px_24px] pointer-events-none"></div>

                    {/* Left Panel: Server-Side Rendering (The "Bot" View) */}
                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col transform hover:-translate-y-1 transition-transform duration-500 z-10 group/panel">
                        {/* Panel Header */}
                        <div className="h-14 border-b border-slate-100 flex items-center justify-between px-6 bg-white sticky top-0 z-10">
                            <div className="flex items-center gap-3">
                                <span className="relative flex h-2.5 w-2.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                                </span>
                                <span className="text-[13px] font-semibold text-slate-800 tracking-tight group-hover/panel:text-red-600 transition-colors">
                                    Server-Side Rendering
                                </span>
                            </div>
                            <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-red-50 text-red-500 border border-red-100 uppercase tracking-wider shadow-sm">
                                JS Disabled
                            </span>
                        </div>
                        {/* Panel Content */}
                        <div className="flex-1 bg-slate-50/50 relative overflow-hidden">
                            {/* Recursive visualization: showing the landing page itself */}
                            <MockPageContent isHydrated={false} />
                        </div>
                    </div>

                    {/* Right Panel: Client-Side Rendering (The "User" View) */}
                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col transform hover:-translate-y-1 transition-transform duration-500 z-10 group/panel">
                        {/* Panel Header */}
                        <div className="h-14 border-b border-emerald-100/50 flex items-center justify-between px-6 bg-white sticky top-0 z-10">
                            <div className="flex items-center gap-3">
                                <span className="relative flex h-2.5 w-2.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
                                </span>
                                <span className="text-[13px] font-semibold text-slate-900 tracking-tight group-hover/panel:text-blue-600 transition-colors">
                                    Client-Side Rendering
                                </span>
                            </div>
                            <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-blue-50 text-blue-500 border border-blue-100 uppercase tracking-wider shadow-sm">
                                JS Enabled
                            </span>
                        </div>
                        {/* Panel Content (Interactive/Full) */}
                        <div className="flex-1 bg-white relative overflow-hidden">
                            <MockPageContent isHydrated={true} />
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
