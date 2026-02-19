import { Link } from "react-router-dom"
import { Button } from "@/components/ui/Button"
import { MeetThePharmacist } from "@/components/about/MeetThePharmacist"
import { Licenses } from "@/components/about/Licenses"

export function AboutPage() {
    return (
        <div className="bg-background text-foreground min-h-screen font-sans selection:bg-primary-100 selection:text-primary-900 pb-20">
            {/* 1. Header Section - PREMIUM UPGRADE */}
            <div className="relative pt-40 pb-24 container mx-auto px-6">
                <div className="absolute top-0 inset-x-0 h-px bg-primary-100/50"></div>
                <div className="max-w-5xl">
                    <span className="text-primary-600 font-bold tracking-[0.3em] uppercase text-xs mb-8 block">Our Identity</span>
                    <h1 className="text-6xl md:text-9xl font-black text-primary-950 font-serif leading-none tracking-tighter uppercase mb-12">
                        Our <br /> <span className="text-neutral-300 italic font-medium">Story.</span>
                    </h1>
                    <p className="text-2xl text-neutral-400 font-light max-w-2xl leading-relaxed mb-12">
                        Decades of combined pharmaceutical intelligence, dedicated to the vitality of the Mpraeso community.
                    </p>
                    <div className="flex items-center gap-4 text-neutral-300 text-[10px] font-bold uppercase tracking-[0.3em]">
                        <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
                        <span className="italic">/</span>
                        <span className="text-primary-800">Our History</span>
                    </div>
                </div>
            </div>

            {/* 2. Main Story Section */}
            <section className="container mx-auto px-6 py-24 border-y border-primary-50">
                <div className="grid lg:grid-cols-2 gap-24 items-center">
                    {/* Left Image */}
                    <div className="relative group">
                        <div className="aspect-[4/5] overflow-hidden rounded-[3rem] relative shadow-2xl border border-primary-50">
                            <img
                                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=2000"
                                alt="Pharmacist at work"
                                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105 opacity-95 group-hover:opacity-100"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary-950/40 to-transparent"></div>
                        </div>
                        {/* Decorative floating card */}
                        <div className="absolute -bottom-10 -right-10 bg-white border border-primary-50 p-10 rounded-[2.5rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)] max-w-xs hidden md:block animate-in fade-in slide-in-from-right-10 duration-1000 group-hover:-translate-y-2 transition-transform">
                            <p className="text-6xl font-black text-primary-600 mb-2 font-serif tracking-tighter">15+</p>
                            <p className="text-primary-950 font-bold uppercase tracking-widest text-[10px]">Years of Excellent Service</p>
                        </div>
                    </div>

                    {/* Right Content */}
                    <div className="space-y-12 lg:pl-12">
                        <div className="space-y-8">
                            <span className="text-xs font-bold tracking-[0.3em] text-primary-400 uppercase block">The ASM Narrative</span>
                            <h2 className="text-5xl md:text-7xl font-bold leading-[0.9] font-serif text-primary-950 uppercase tracking-tighter">
                                Excellence in <br />
                                <span className="text-neutral-300 italic font-medium">Healthcare.</span>
                            </h2>
                            <p className="text-neutral-500 text-2xl leading-relaxed font-light">
                                ASM Pharmacy began with a simple mission: to bridge the gap between doctor and patient with unwavering integrity.
                            </p>
                            <p className="text-neutral-400 leading-relaxed text-lg font-light">
                                Founded in 2010, we believe that understanding your medication is just as important as the clinical outcome. We are your partners in health, offering personalized counseling and chronic disease management.
                            </p>
                        </div>

                        <Button className="rounded-full h-16 px-12 bg-primary-600 hover:bg-primary-500 text-white text-xs font-bold uppercase tracking-widest shadow-2xl shadow-primary-200 transition-all hover:scale-105" asChild>
                            <Link to="/contact">Contact Our Team</Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* 3. Skills & Stats Section */}
            <section className="container mx-auto px-6 py-32">
                <div className="grid lg:grid-cols-2 gap-24">
                    {/* Skills */}
                    <div className="space-y-16">
                        <div className="space-y-6">
                            <span className="text-primary-600 font-bold tracking-[0.3em] uppercase text-[10px] block">Our Capabilities</span>
                            <h2 className="text-4xl md:text-5xl font-bold font-serif text-primary-950 uppercase tracking-tighter">Our Core <span className="text-neutral-300 italic font-medium">Expertise.</span></h2>
                            <p className="text-neutral-500 leading-relaxed max-w-lg text-lg font-light">
                                Our team undergoes rigorous continuous training to synchronize with global pharmaceutical advancements.
                            </p>
                        </div>

                        <div className="space-y-12 pr-12">
                            <div className="space-y-4">
                                <div className="flex justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-primary-900 px-1">
                                    <span>Patient Care & Advice</span>
                                    <span>98% Accuracy</span>
                                </div>
                                <div className="h-1.5 w-full bg-primary-50 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary-600 w-[98%] rounded-full shadow-lg shadow-primary-200"></div>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-primary-900 px-1">
                                    <span>Pharmacy Care Standards</span>
                                    <span>95% Reliability</span>
                                </div>
                                <div className="h-1.5 w-full bg-primary-50 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary-600 w-[95%] rounded-full shadow-lg shadow-primary-200"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-x-12 gap-y-20 py-12 px-8 bg-secondary/20 rounded-[3rem] border border-primary-50">
                        <div className="space-y-3">
                            <p className="text-7xl font-bold text-primary-950 font-serif leading-none tracking-tighter">15+</p>
                            <p className="text-primary-400 text-[10px] font-bold uppercase tracking-[0.2em]">Clinical Years</p>
                        </div>
                        <div className="space-y-3">
                            <p className="text-7xl font-bold text-primary-950 font-serif leading-none tracking-tighter">12k</p>
                            <p className="text-primary-400 text-[10px] font-bold uppercase tracking-[0.2em]">Verified Patients</p>
                        </div>
                        <div className="space-y-3">
                            <p className="text-7xl font-bold text-primary-950 font-serif leading-none tracking-tighter">50k</p>
                            <p className="text-primary-400 text-[10px] font-bold uppercase tracking-[0.2em]">Records Filled</p>
                        </div>
                        <div className="space-y-3">
                            <p className="text-7xl font-bold text-primary-950 font-serif leading-none tracking-tighter">12</p>
                            <p className="text-primary-400 text-[10px] font-bold uppercase tracking-[0.2em]">Industry Honors</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Cinematic CTA Banner */}
            <section className="container mx-auto px-6 py-24">
                <div className="relative rounded-[4rem] overflow-hidden h-[500px] md:h-[600px] flex items-center justify-center group shadow-2xl border border-primary-900">
                    <div className="absolute inset-0">
                        <img
                            src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&q=80&w=2000"
                            alt="Pharmacy Lab"
                            className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110 opacity-60 mix-blend-multiply bg-primary-950"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary-950 via-primary-900/40 to-transparent"></div>
                    </div>

                    <div className="relative z-10 text-center max-w-4xl px-8">
                        <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary-300 mb-8 block transition-all group-hover:tracking-[0.6em] duration-1000">Care Without Compromise</span>
                        <h2 className="text-5xl md:text-8xl font-bold text-white mb-12 leading-[0.9] font-serif uppercase tracking-tighter">
                            Ready To <br /> <span className="italic font-medium text-neutral-300">Get Started.</span>
                        </h2>
                        <Button className="rounded-full h-20 px-16 bg-white text-primary-950 hover:bg-primary-50 text-xs font-bold uppercase tracking-[0.3em] transition-all hover:scale-105 border-0 shadow-2xl" asChild>
                            <Link to="/contact">Contact Us Now</Link>
                        </Button>
                    </div>
                </div>
            </section>

            <div className="bg-secondary/20 border-t border-primary-50 py-32 mt-12">
                <MeetThePharmacist />
            </div>

            <div className="bg-background pt-32">
                <Licenses />
            </div>
        </div>
    )
}
