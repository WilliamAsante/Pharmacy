import { Facebook, Mail, Award, Verified } from "lucide-react"

export function MeetThePharmacist() {
    return (
        <section className="container mx-auto px-6">
            <div className="max-w-7xl mx-auto bg-white border border-primary-50 rounded-[4rem] overflow-hidden shadow-2xl relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-full blur-[100px] -mr-32 -mt-32 opacity-40"></div>

                <div className="flex flex-col lg:flex-row items-stretch">
                    {/* Image Area */}
                    <div className="lg:w-1/2 relative min-h-[500px] group">
                        <img
                            src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=1500"
                            alt="Dr. William Asante"
                            className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary-950/60 via-transparent to-transparent"></div>

                        <div className="absolute bottom-10 left-10 space-y-2">
                            <div className="flex items-center gap-2 text-white/80 text-[10px] font-bold uppercase tracking-widest border-b border-white/20 pb-2 mb-4">
                                <Verified className="h-4 w-4" /> Board Certified PharmD
                            </div>
                            <h3 className="text-4xl font-bold text-white font-serif uppercase tracking-tight leading-none">Dr. William Asante</h3>
                            <p className="text-primary-100 italic font-medium font-serif text-xl">Chief Medical Director</p>
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="lg:w-1/2 p-12 md:p-20 flex flex-col justify-center space-y-10">
                        <div className="space-y-6">
                            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary-600 block">Leadership Profile</span>
                            <h2 className="text-5xl md:text-7xl font-bold text-primary-950 font-serif leading-[0.9] uppercase tracking-tighter">
                                Clinical <br /> <span className="text-neutral-300 italic font-medium">Philosophy.</span>
                            </h2>
                        </div>

                        <div className="space-y-6 prose prose-lg prose-neutral prose-p:text-neutral-500 prose-p:font-light prose-p:leading-relaxed max-w-md">
                            <p className="text-xl">
                                "Health is not merely the absence of disease, but a state of complete physical and mental synchronization."
                            </p>
                            <p>
                                Dr. Asante brings over 15 years of surgical-grade pharmaceutical oversight to ASM. His approach combines traditional clinical excellence with modern digital accessibility, ensuring every patient receives a personalized health blueprint.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-8 pt-6 border-t border-primary-50">
                            <div className="flex items-center gap-4 group cursor-pointer">
                                <div className="h-12 w-12 rounded-full border border-primary-100 flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-all duration-500">
                                    <Facebook className="h-5 w-5" />
                                </div>
                                <span className="text-[10px] font-bold uppercase tracking-widest text-primary-900">Connect</span>
                            </div>
                            <div className="flex items-center gap-4 group cursor-pointer">
                                <div className="h-12 w-12 rounded-full border border-primary-100 flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-all duration-500">
                                    <Mail className="h-5 w-5" />
                                </div>
                                <span className="text-[10px] font-bold uppercase tracking-widest text-primary-900">Clinical Mail</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <Award className="h-8 w-8 text-primary-600" />
                                <span className="text-[10px] font-bold uppercase tracking-widest text-primary-400">PharmD Honor Roll '23</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
