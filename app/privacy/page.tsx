import { Shield, Lock, EyeOff, FileText, CheckCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
    title: "Privacy Policy | RenderScope",
    description: "RenderScope is built for privacy. We collect zero data. Everything runs locally.",
};

export default function PrivacyPage() {
    return (
        <main className="min-h-screen relative overflow-hidden font-sans bg-[#fcfdfd] text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
            <Navbar />
            
            <section className="pt-40 pb-24 px-6 sm:px-12 max-w-4xl mx-auto relative overflow-hidden">
                <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20">
                     <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 mb-8 text-slate-600 font-medium text-sm">
                        <Lock size={16} className="text-emerald-500" />
                        <span>Private by Default</span>
                    </div>
                    
                    <h1 className="text-4xl sm:text-6xl font-bold tracking-tighter text-slate-900 mb-8">
                        Privacy <br />
                        <span className="text-emerald-600">Policy</span>
                    </h1>
                    
                    <p className="text-xl text-slate-600 font-light leading-relaxed max-w-2xl mb-12">
                        At RenderScope, we believe privacy is a fundamental right, not a feature. Here is precisely how we handle your data (spoiler: we don't).
                    </p>
                </div>

                <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 sm:p-12 prose prose-slate max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-p:text-slate-600 prose-li:text-slate-600">
                    
                    <div className="flex items-start gap-6 mb-12 not-prose p-6 bg-emerald-50/50 border border-emerald-100 rounded-2xl">
                        <div className="w-12 h-12 min-w-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                            <Shield size={24} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Short Version</h3>
                            <p className="text-slate-600 leading-relaxed">
                                RenderScope does <strong>not</strong> collect, store, or share any personal data. We do not use analytics, tracking cookies, or third-party scripts. The extension runs entirely on your local machine.
                            </p>
                        </div>
                    </div>

                    <h2>Data Collection</h2>
                    <p>
                        We do not collect any personal information. When you use RenderScope to inspect a website, the analysis happens locally within your browser. No data about the sites you visit or the content you view is sent to our servers or any third parties.
                    </p>

                    <h2>Permissions</h2>
                    <p>
                        RenderScope requires specific browser permissions to function properly. Here is why we need them:
                    </p>
                    <ul className="list-none pl-0 space-y-4 not-prose my-8">
                        <li className="flex items-start gap-3">
                            <CheckCircle size={20} className="text-emerald-500 mt-1" />
                            <div>
                                <strong className="text-slate-900">activeTab</strong>
                                <p className="text-sm text-slate-500">Allows the extension to access the content of the current tab only when you click the extension icon. This is necessary to fetch the page's source code for analysis.</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <CheckCircle size={20} className="text-emerald-500 mt-1" />
                            <div>
                                <strong className="text-slate-900">scripting</strong>
                                <p className="text-sm text-slate-500">Allows us to inject CSS to highlight or visualize elements on the page (like the split view overlay) without modifying the actual page content permanently.</p>
                            </div>
                        </li>
                    </ul>

                    <h2>Third-Party Services</h2>
                    <p>
                        We do not integrate with any third-party analytics services (like Google Analytics, Mixpanel, etc.) inside the extension. The extension is completely self-contained.
                    </p>

                    <h2>Updates to Privacy Policy</h2>
                    <p>
                        We may update this policy from time to time. Since we collect no data, these updates will likely be minor clarifications. Major changes will be communicated via the extension update notes.
                    </p>

                    <h2>Contact Us</h2>
                    <p>
                        If you have any questions about this Privacy Policy, please contact us at <a href="mailto:hello@sourav.dev" className="text-emerald-600 hover:underline">hello@sourav.dev</a>.
                    </p>
                    
                    <div className="mt-12 text-sm text-slate-400 text-center not-prose border-t pt-8">
                        Last updated: March 04, 2026
                    </div>
                </div>

            </section>
            
            <Footer />
        </main>
    );
}
