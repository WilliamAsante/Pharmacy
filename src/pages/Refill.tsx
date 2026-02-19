import { Link } from "react-router-dom"
import { RefillForm } from "@/components/refill/RefillForm"
import { ArrowLeft, Clock } from "lucide-react"

export function RefillPage() {
    return (
        <div className="flex flex-col lg:flex-row min-h-screen bg-background text-foreground selection:bg-primary-100 selection:text-primary-900">
            {/* Left Panel - Immersive Content */}
            <div className="lg:w-5/12 relative lg:fixed lg:inset-y-0 lg:left-0 bg-primary-50 border-r border-primary-50 overflow-hidden group">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.1),transparent_50%)]"></div>

                <div className="relative h-full flex flex-col justify-between p-12 lg:p-20 z-10">
                    <div>
                        <Link to="/" className="group inline-flex items-center text-[10px] font-bold uppercase tracking-[0.3em] text-primary-400 hover:text-primary-700 transition-colors mb-20">
                            <ArrowLeft className="mr-3 h-4 w-4 transform group-hover:-translate-x-1 transition-transform" /> Back to Sanctuary
                        </Link>

                        <div className="space-y-8">
                            <span className="text-primary-600 font-bold tracking-[0.3em] uppercase text-xs block">Refill Management</span>
                            <h1 className="text-6xl lg:text-8xl font-black tracking-tighter leading-[0.85] mb-8 text-primary-950 font-serif uppercase">
                                Online <br /> <span className="text-neutral-300 italic font-medium">Refills.</span>
                            </h1>
                            <p className="text-xl text-neutral-500 font-light max-w-sm leading-relaxed">
                                Secure, fast, and clinically accurate. Managing your medications has never been this easy.
                            </p>
                        </div>
                    </div>

                    {/* Process Flow */}
                    <div className="space-y-12 hidden lg:block">
                        <div className="flex gap-8 items-start group/step">
                            <div className="h-14 w-14 rounded-2xl border border-primary-100 flex items-center justify-center shrink-0 text-primary-600 bg-white group-hover/step:bg-primary-600 group-hover/step:text-white group-hover/step:shadow-xl group-hover/step:shadow-primary-200 transition-all duration-500 rotate-3 group-hover/step:rotate-0">
                                <span className="font-serif font-bold text-xl">01</span>
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-lg font-bold uppercase tracking-widest text-primary-950 font-serif">Upload Prescription</h3>
                                <p className="text-neutral-500 font-light text-sm">Upload a digital scan of your valid clinical prescription.</p>
                            </div>
                        </div>
                        <div className="flex gap-8 items-start group/step">
                            <div className="h-14 w-14 rounded-2xl border border-primary-100 flex items-center justify-center shrink-0 text-primary-600 bg-white group-hover/step:bg-primary-600 group-hover/step:text-white group-hover/step:shadow-xl group-hover/step:shadow-primary-200 transition-all duration-500 -rotate-3 group-hover/step:rotate-0">
                                <span className="font-serif font-bold text-xl">02</span>
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-lg font-bold uppercase tracking-widest text-primary-950 font-serif">Verification</h3>
                                <p className="text-neutral-500 font-light text-sm">Our clinicians verify dosage and medication availability.</p>
                            </div>
                        </div>
                        <div className="flex gap-8 items-start group/step">
                            <div className="h-14 w-14 rounded-2xl border border-primary-100 flex items-center justify-center shrink-0 text-primary-600 bg-white group-hover/step:bg-primary-600 group-hover/step:text-white group-hover/step:shadow-xl group-hover/step:shadow-primary-200 transition-all duration-500 rotate-1 group-hover/step:rotate-0">
                                <span className="font-serif font-bold text-xl">03</span>
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-lg font-bold uppercase tracking-widest text-primary-950 font-serif">Ready for Pickup</h3>
                                <p className="text-neutral-500 font-light text-sm">Your medications are prepared for pickup or secure delivery.</p>
                            </div>
                        </div>
                    </div>

                    <div className="pt-10 border-t border-primary-100 hidden lg:block">
                        <div className="flex items-center gap-3 text-[10px] font-bold text-primary-500 uppercase tracking-widest">
                            <Clock className="h-4 w-4 animate-pulse" />
                            <span>Average Processing Time: 120 Mins</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Panel - Form Area */}
            <div className="lg:w-7/12 lg:ml-[41.666667%] min-h-screen bg-background">
                <div className="max-w-4xl mx-auto px-6 py-24 lg:p-32">
                    <RefillForm />
                </div>
            </div>
        </div>
    )
}
