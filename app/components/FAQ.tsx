"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";

const questions = [
    {
        q: "Does RenderScope insert any code into my project?",
        a: "Absolutely not. RenderScope is a passive browser extension. It reads the response from the server and displays it in a separate view. It does not tamper with your DOM, inject scripts into your production code, or require any npm packages.",
    },
    {
        q: "Why is the SSR view sometimes empty?",
        a: "If your SSR view is empty, it usually means your application is completely Client-Side Rendered (CSR) - like a standard Create React App or SPA where the initial HTML is just a white page with a script tag. This is bad for SEO!",
    },
    {
        q: "Does it work with localhost?",
        a: "Yes! RenderScope works perfectly on localhost, staging environments, and production URLs. It requires no server-side configuration.",
    },
    {
        q: "Why is it better than 'View Source'?",
        a: "'View Source' shows you raw text code. RenderScope renders that code visually, showing you exactly what a bot sees—layout shifts, missing images, and empty content blocks that raw code hides.",
    },
    {
        q: "Is my data private?",
        a: "Yes. The extension creates the preview entirely within your browser's local memory. No URL, page content, or user data is ever sent to any external server.",
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="py-24 px-6 max-w-200 mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center text-slate-900">
                Common Questions
            </h2>
            <p className="text-center text-slate-500 mb-16">
                Everything you need to know about the extension.
            </p>

            <div className="space-y-4">
                {questions.map((faq, i) => (
                    <div
                        key={i}
                        className="border border-slate-200 rounded-2xl bg-slate-50/50 overflow-hidden transition-all hover:border-emerald-200/50"
                    >
                        <button
                            onClick={() =>
                                setOpenIndex(openIndex === i ? null : i)
                            }
                            className="w-full text-left p-6 flex items-center justify-between text-slate-900 font-medium hover:bg-slate-50 transition-colors"
                        >
                            <span>{faq.q}</span>
                            {openIndex === i ? (
                                <Minus
                                    size={18}
                                    className="text-emerald-500 min-w-4.5"
                                />
                            ) : (
                                <Plus
                                    size={18}
                                    className="text-slate-400 min-w-4.5"
                                />
                            )}
                        </button>

                        <div
                            className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${openIndex === i ? "max-h-48 opacity-100" : "max-h-0 opacity-0"}`}
                        >
                            <p className="px-6 pb-6 text-slate-500 leading-relaxed text-sm">
                                {faq.a}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
