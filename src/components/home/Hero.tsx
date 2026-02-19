import { Link } from "react-router-dom"
import { ArrowRight, MessageCircle, Pill } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Section } from "@/components/ui/Section"

export function Hero() {
    return (
        <Section className="py-0 md:py-0 overflow-hidden relative min-h-screen flex items-center bg-background text-foreground selection:bg-primary-100 selection:text-primary-900">
            {/* Subtle Wellness Gradient Background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.08),transparent_50%)]"></div>
            <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-primary-50 rounded-full blur-[160px] pointer-events-none opacity-40"></div>

            <div className="container mx-auto px-6 relative z-10 pt-40 pb-20">
                <div className="grid lg:grid-cols-2 gap-24 items-center">

                    {/* Left Content */}
                    <div className="space-y-16 animate-in fade-in slide-in-from-left-10 duration-1000">
                        <div className="space-y-8">
                            <div className="flex items-center gap-4">
                                <span className="h-px w-12 bg-primary-600"></span>
                                <span className="text-primary-600 font-bold tracking-[0.4em] uppercase text-[10px]">Open Now 2025</span>
                            </div>
                            <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-[0.85] text-primary-950 uppercase font-serif">
                                TRUSTED <br />
                                CARE. <br />
                                FOR <span className="text-neutral-200 italic font-medium">YOU.</span>
                            </h1>

                            <p className="text-2xl text-neutral-400 max-w-xl leading-relaxed font-light border-l-2 border-primary-50 pl-10 py-2">
                                Expert pharmacy care focused on your health and well-being.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-6 pt-6">
                            <Button size="lg" className="rounded-full h-20 px-12 text-xs bg-primary-600 text-white hover:bg-primary-500 border-0 transition-all hover:scale-105 shadow-2xl shadow-primary-200 font-bold uppercase tracking-[0.2em]" asChild>
                                <Link to="/refill" className="flex items-center">
                                    <Pill className="mr-3 h-5 w-5" />
                                    Order Refill
                                </Link>
                            </Button>
                            <Button size="lg" variant="outline" className="rounded-full h-20 px-12 text-xs border-primary-100 text-primary-900 hover:bg-white hover:border-primary-600 transition-all hover:scale-105 font-bold uppercase tracking-[0.2em]" asChild>
                                <Link to="/ask" className="flex items-center">
                                    <MessageCircle className="mr-3 h-5 w-5" />
                                    Ask a Pharmacist
                                </Link>
                            </Button>
                        </div>

                        {/* Trust Metrics */}
                        <div className="flex items-center gap-16 pt-16 border-t border-primary-50">
                            <div className="space-y-2">
                                <p className="text-5xl font-bold text-primary-950 font-serif leading-none tracking-tighter">15+</p>
                                <p className="text-[10px] text-primary-400 font-bold uppercase tracking-[0.2em]">Years of Service</p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-5xl font-bold text-primary-950 font-serif leading-none tracking-tighter">12k+</p>
                                <p className="text-[10px] text-primary-400 font-bold uppercase tracking-[0.2em]">Happy Patients</p>
                            </div>
                            <div className="flex -space-x-4">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="h-14 w-14 rounded-full border-4 border-background bg-secondary flex items-center justify-center text-[10px] font-bold text-primary-300 shadow-sm overflow-hidden grayscale hover:grayscale-0 transition-all cursor-crosshair">
                                        <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" className="w-full h-full object-cover" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Image Composition */}
                    <div className="relative h-[800px] w-full hidden lg:block perspective-1000">
                        <div className="absolute top-0 right-0 w-[95%] h-full bg-secondary rounded-[4rem] overflow-hidden border border-primary-50 group shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-[1.5s]">
                            <img
                                src="https://images.unsplash.com/photo-1628771065518-0d82f1938462?q=80&w=2000&auto=format&fit=crop"
                                alt="Modern Pharmacy Interior"
                                className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110 opacity-80 mix-blend-multiply bg-primary-950"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary-950/60 via-transparent to-transparent"></div>

                            {/* Floating Card */}
                            <div className="absolute bottom-16 left-16 right-16 p-10 bg-white/10 backdrop-blur-3xl border border-white/20 rounded-[3rem] flex items-center justify-between shadow-2xl animate-in slide-in-from-bottom-10 delay-500 duration-1000">
                                <div className="space-y-2">
                                    <p className="text-white font-bold text-3xl font-serif uppercase tracking-tight">Expert Care.</p>
                                    <p className="text-primary-100/70 text-sm font-light uppercase tracking-widest">Your Modern Pharmacy</p>
                                </div>
                                <div className="h-20 w-20 rounded-full bg-white text-primary-950 flex items-center justify-center shadow-2xl group-hover:bg-primary-600 group-hover:text-white transition-all duration-700">
                                    <ArrowRight className="h-10 w-10 transform group-hover:rotate-45 transition-transform" />
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </Section >
    )
}
