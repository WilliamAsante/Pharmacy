import { Link } from "react-router-dom"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Section } from "@/components/ui/Section"

export function AboutSnapshot() {
    return (
        <Section className="py-24 md:py-32 bg-background border-t border-primary-100">
            <div className="grid lg:grid-cols-2 gap-24 items-center">
                <div className="relative group">
                    <div className="aspect-[4/5] rounded-[3rem] overflow-hidden relative shadow-2xl border border-primary-50">
                        <img
                            src="https://images.unsplash.com/photo-1590611936760-069db7b726ce?q=80&w=2000&auto=format&fit=crop"
                            alt="Pharmacist interaction"
                            className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105 opacity-95 group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary-950/40 via-transparent to-transparent"></div>
                    </div>

                    {/* Floating Stat Card */}
                    <div className="absolute -bottom-8 -right-8 bg-white border border-primary-100 p-10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] max-w-xs animate-float hidden md:block z-10">
                        <p className="font-bold text-6xl text-primary-600 mb-2 font-serif">15+</p>
                        <p className="text-sm text-primary-900 font-bold uppercase tracking-widest leading-tight">Years of dedicated healthcare service</p>
                    </div>
                </div>

                <div className="space-y-10 lg:pl-10">
                    <div className="space-y-6">
                        <span className="text-primary-600 font-bold tracking-[0.3em] uppercase text-xs">A Better Life For You</span>
                        <h2 className="text-5xl md:text-6xl font-bold text-primary-950 leading-[1.05] font-serif uppercase tracking-tighter">
                            More Than Just <br /> <span className="text-neutral-300 italic font-medium">A Dispensary.</span>
                        </h2>
                    </div>

                    <p className="text-xl text-neutral-500 leading-relaxed font-light">
                        At ASM Pharmacy, we believe that healthcare is built on trust and understanding. We don't just provide medication; we offer expert guidance tailored to your unique wellness journey.
                    </p>

                    <ul className="space-y-5 pt-4">
                        {[
                            "Licensed clinical pharmacists",
                            "Personalized wellness consultations",
                            "Commitment to medication safety",
                        ].map((item, i) => (
                            <li key={i} className="flex items-center group/item">
                                <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center mr-5 shrink-0 group-hover/item:bg-primary-600 group-hover/item:text-white transition-all duration-300">
                                    <CheckCircle2 className="h-5 w-5 text-primary-600 group-hover/item:text-white" />
                                </div>
                                <span className="text-xl text-primary-900 font-medium">{item}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="pt-10">
                        <Button size="lg" className="bg-primary-600 text-white hover:bg-primary-500 rounded-full px-12 h-14 text-base font-bold uppercase tracking-widest shadow-xl shadow-primary-200 transition-all hover:scale-105" asChild>
                            <Link to="/about">
                                Our Story <ArrowRight className="ml-3 h-5 w-5" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </Section>
    )
}
