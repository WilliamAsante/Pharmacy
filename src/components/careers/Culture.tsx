import { Heart, Users, Zap } from "lucide-react"
import { Section } from "@/components/ui/Section"

export function Culture() {
    return (
        <Section background="soft" className="border-t border-primary-50">
            <div className="text-center max-w-4xl mx-auto mb-20 md:mb-28">
                <span className="text-primary-600 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Our Core Values</span>
                <h2 className="text-4xl md:text-6xl font-bold text-primary-950 font-serif mb-6 leading-tight">A Culture Of <span className="text-neutral-300 italic">Compassion.</span></h2>
                <p className="text-xl text-neutral-500 font-light leading-relaxed max-w-2xl mx-auto">
                    At ASM Pharmacy, we aren't just staff; we are partners in our community's health journey. We foster a space where care meets professional expertise.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
                <div className="group text-center space-y-8">
                    <div className="h-20 w-20 mx-auto bg-white border border-primary-50 rounded-[2rem] flex items-center justify-center shadow-sm group-hover:bg-primary-600 group-hover:text-white group-hover:shadow-2xl group-hover:shadow-primary-200 transition-all duration-700 -rotate-3 group-hover:rotate-0">
                        <Heart className="h-10 w-10 text-primary-500 group-hover:text-white transition-colors duration-500" />
                    </div>
                    <div className="space-y-4">
                        <h3 className="font-bold text-2xl text-primary-950 font-serif">Patient First</h3>
                        <p className="text-neutral-500 font-light leading-relaxed">We prioritize your well-being above all else, anchoring every decision in care and safety.</p>
                    </div>
                </div>

                <div className="group text-center space-y-8">
                    <div className="h-20 w-20 mx-auto bg-white border border-primary-50 rounded-[2rem] flex items-center justify-center shadow-sm group-hover:bg-primary-600 group-hover:text-white group-hover:shadow-2xl group-hover:shadow-primary-200 transition-all duration-700 rotate-6 group-hover:rotate-0">
                        <Users className="h-10 w-10 text-primary-500 group-hover:text-white transition-colors duration-500" />
                    </div>
                    <div className="space-y-4">
                        <h3 className="font-bold text-2xl text-primary-950 font-serif">Deep Collaboration</h3>
                        <p className="text-neutral-500 font-light leading-relaxed">Teamwork is our standard. We learn from each other to deliver superior care.</p>
                    </div>
                </div>

                <div className="group text-center space-y-8">
                    <div className="h-20 w-20 mx-auto bg-white border border-primary-50 rounded-[2rem] flex items-center justify-center shadow-sm group-hover:bg-primary-600 group-hover:text-white group-hover:shadow-2xl group-hover:shadow-primary-200 transition-all duration-700 -rotate-6 group-hover:rotate-0">
                        <Zap className="h-10 w-10 text-primary-500 group-hover:text-white transition-colors duration-500" />
                    </div>
                    <div className="space-y-4">
                        <h3 className="font-bold text-2xl text-primary-950 font-serif">Constant Mastery</h3>
                        <p className="text-neutral-500 font-light leading-relaxed">We pursue continuous education, staying at the absolute edge of modern healthcare.</p>
                    </div>
                </div>
            </div>
        </Section>
    )
}
