import { Mail, Github, MessageSquare, ArrowRight } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
    title: "Support | RenderScope",
    description: "Get help with RenderScope. Report bugs, feature requests, or contact the team.",
};

export default function SupportPage() {
    return (
        <main className="min-h-screen relative overflow-hidden font-sans bg-[#fcfdfd] text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
            <Navbar />
            
            <section className="pt-40 pb-24 px-6 sm:px-12 max-w-5xl mx-auto relative overflow-hidden">
                <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20">
                     <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 mb-8 text-emerald-700 font-medium text-sm">
                        <MessageSquare size={16} />
                        <span>We're here to help</span>
                    </div>
                    
                    <h1 className="text-4xl sm:text-6xl font-bold tracking-tighter text-slate-900 mb-8">
                        Support & <br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-600 to-teal-500">
                            Community
                        </span>
                    </h1>
                    
                    <p className="text-xl text-slate-600 font-light leading-relaxed max-w-2xl mb-12">
                        Something not working right? Have a feature request? Here are the best ways to get in touch with the RenderScope team.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {/* GitHub Issues */}
                    <a 
                        href="https://github.com/dsouravcom/RenderScope/issues" 
                        target="_blank"
                        className="group p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:border-emerald-200 transition-all duration-300 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Github size={120} className="transform rotate-12 translate-x-8 -translate-y-8" />
                        </div>
                        
                        <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-700 mb-6 group-hover:scale-110 transition-transform">
                            <Github size={24} />
                        </div>
                        
                        <h3 className="text-2xl font-bold text-slate-900 mb-3">GitHub Issues</h3>
                        <p className="text-slate-500 mb-8 leading-relaxed">
                            Found a bug or have a technical question? The fastest way to get help is to open an issue on our GitHub repository.
                        </p>
                        
                        <div className="flex items-center text-emerald-600 font-bold group-hover:gap-2 transition-all">
                            Open an Issue <ArrowRight size={18} className="ml-2" />
                        </div>
                    </a>

                    {/* Email Support */}
                    <a 
                        href="mailto:hello@sourav.dev" 
                        className="group p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:border-emerald-200 transition-all duration-300 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Mail size={120} className="transform rotate-12 translate-x-8 -translate-y-8" />
                        </div>
                        
                        <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-110 transition-transform">
                            <Mail size={24} />
                        </div>
                        
                        <h3 className="text-2xl font-bold text-slate-900 mb-3">Email Support</h3>
                        <p className="text-slate-500 mb-8 leading-relaxed">
                            For general inquiries, partnership opportunities, or private feedback, shoot us an email directly.
                        </p>
                        
                        <div className="flex items-center text-emerald-600 font-bold group-hover:gap-2 transition-all">
                            Send Email <ArrowRight size={18} className="ml-2" />
                        </div>
                    </a>
                </div>
                
                {/* FAQ Section Link */}
                <div className="mt-24 text-center">
                    <h3 className="text-2xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h3>
                    <div className="grid md:grid-cols-2 gap-6 text-left max-w-3xl mx-auto">
                        <div className="p-6 bg-slate-50 rounded-xl border border-slate-100">
                            <h4 className="font-bold text-slate-800 mb-2">Is RenderScope free?</h4>
                            <p className="text-slate-600 text-sm">Yes! RenderScope is completely free and open source.</p>
                        </div>
                        <div className="p-6 bg-slate-50 rounded-xl border border-slate-100">
                            <h4 className="font-bold text-slate-800 mb-2">Does it track my data?</h4>
                            <p className="text-slate-600 text-sm">No. RenderScope runs entirely locally in your browser. We don't collect any user data.</p>
                        </div>
                    </div>
                </div>

            </section>
            
            <Footer />
        </main>
    );
}
