export default function Philosophy() {
    return (
        <section className="py-32 bg-slate-950 text-white relative overflow-hidden">
            {/* Background noise texture or subtle gradient */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
            <div className="absolute bottom-0 left-0 w-full h-32 bg-linear-to-t from-slate-950 to-transparent"></div>

            <div className="max-w-225 mx-auto px-6 text-center relative z-10">
                <h2 className="text-3xl md:text-5xl font-medium leading-tight tracking-tight mb-8">
                    "You see the interactive site, <br />
                    but bots see the{" "}
                    <span className="text-emerald-400 font-serif italic">
                        raw HTML
                    </span>
                    ."
                </h2>
                <p className="text-lg md:text-xl text-slate-400 font-light leading-relaxed max-w-2xl mx-auto">
                    While you browse with a high-end device and fast JavaScript
                    execution, crawlers and social bots see something different.
                    RenderScope gives you the power to see that reality
                    instantly.
                </p>
            </div>
        </section>
    );
}
