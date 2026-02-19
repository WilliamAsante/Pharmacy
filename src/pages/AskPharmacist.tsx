import { Link } from "react-router-dom"
import { AskForm } from "@/components/ask/AskForm"
import { FAQ } from "@/components/ask/FAQ"

export function AskPharmacistPage() {
    return (
        <div className="flex flex-col bg-background text-foreground min-h-screen pt-24 pb-20 selection:bg-primary-100 selection:text-primary-900">
            {/* Page Header */}
            <div className="relative pt-20 pb-24 text-center container mx-auto px-6">
                <div className="absolute top-0 inset-x-0 h-px bg-primary-100/50"></div>
                <span className="text-primary-600 font-bold tracking-[0.3em] uppercase text-xs mb-6 block">Pharmacist Connection</span>
                <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-6 text-primary-950 font-serif leading-none uppercase">Ask a Expert</h1>
                <p className="text-neutral-500 max-w-2xl mx-auto text-xl leading-relaxed mb-10 font-light pr-4">
                    Direct access to professional pharmaceutical advice. Secure, confidential, and prioritized for your peace of mind.
                </p>
                <div className="flex items-center justify-center gap-3 text-neutral-400 text-xs tracking-widest uppercase font-bold">
                    <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
                    <span className="text-primary-200">/</span>
                    <span className="text-primary-800">Clinical Advice Center</span>
                </div>
            </div>

            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-20 items-start">
                    {/* Form Section */}
                    <div className="relative group">
                        <div className="absolute -inset-8 bg-primary-100/30 rounded-[3rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                        <div className="relative bg-white border border-primary-50 rounded-[2.5rem] p-10 md:p-14 shadow-2xl shadow-primary-900/5 overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-50 rounded-full blur-3xl -mr-16 -mt-16 opacity-50"></div>
                            <AskForm />
                        </div>
                    </div>

                    {/* FAQ Section */}
                    <div className="space-y-16 lg:pt-14">
                        <div className="space-y-6">
                            <span className="text-primary-600 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Medical Intelligence</span>
                            <h2 className="text-4xl md:text-5xl font-bold text-primary-950 font-serif leading-tight tracking-tighter uppercase">Pre-Consultation <br /><span className="text-neutral-300 italic">Reference.</span></h2>
                            <p className="text-neutral-500 leading-relaxed font-light text-xl max-w-lg">
                                Many common health concerns have established clinical protocols. Review our database for immediate guidance.
                            </p>
                        </div>
                        <FAQ />
                    </div>
                </div>
            </div>
        </div>
    )
}
