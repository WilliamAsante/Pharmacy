import { ArrowUpRight } from "lucide-react"
import { Section } from "@/components/ui/Section"
import { cn } from "@/lib/utils"

const services = [
    {
        id: "01",
        title: "Prescription",
        subtitle: "Filling",
        desc: "Precision digital records & expedited processing for your prescriptions.",
        bgClass: "group-hover:bg-primary-50/50"
    },
    {
        id: "02",
        title: "Health",
        subtitle: "Screening",
        desc: "Comprehensive diagnostic checks covering BP, Blood Sugar & BMI daily.",
        bgClass: "group-hover:bg-primary-50/50"
    },
    {
        id: "03",
        title: "Medication",
        subtitle: "Counseling",
        desc: "Expert private sessions focusing on your unique treatment and usage safety.",
        bgClass: "group-hover:bg-primary-50/50"
    },
    {
        id: "04",
        title: "Home",
        subtitle: "Delivery",
        desc: "Direct-to-door secure delivery for all your essential healthcare supplies.",
        bgClass: "group-hover:bg-primary-50/50"
    },
]

export function QuickServices() {
    return (
        <Section className="py-24 bg-background" container={false}>
            <div className="container mx-auto px-4">
                <div className="flex flex-col border-t border-primary-100">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className={cn(
                                "group relative border-b border-primary-100 transition-all duration-700 hover:py-16 py-10 cursor-pointer overflow-hidden",
                                service.bgClass
                            )}
                        >
                            {/* Animated Background Flow */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 bg-gradient-to-r from-transparent via-primary-50/30 to-transparent skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] pointer-events-none"></div>

                            <div className="flex items-center justify-between relative z-10">
                                <div className="flex items-baseline gap-12 md:gap-24">
                                    <span className="text-xs font-mono text-neutral-400 group-hover:text-primary-600 transition-colors duration-500 font-bold tracking-[0.3em]">
                                        /{service.id}
                                    </span>

                                    <div className="max-w-2xl">
                                        <h3 className="text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tighter text-primary-950/20 group-hover:text-primary-950 transition-colors duration-700 font-serif leading-none">
                                            {service.title} <span className="text-neutral-200 group-hover:text-primary-400 italic font-medium transition-colors duration-700">{service.subtitle}</span>
                                        </h3>
                                        {/* Description reveals on hover */}
                                        <div className="h-0 overflow-hidden group-hover:h-auto transition-all duration-700 ease-in-out opacity-0 group-hover:opacity-100 pt-0 group-hover:pt-6">
                                            <p className="text-xl text-neutral-500 font-light max-w-lg leading-relaxed">
                                                {service.desc}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="h-14 w-14 md:h-24 md:w-24 rounded-full border border-primary-100 flex items-center justify-center group-hover:bg-primary-600 group-hover:border-primary-600 transition-all duration-700 shrink-0 group-hover:scale-110 shadow-sm group-hover:shadow-2xl group-hover:shadow-primary-200">
                                    <ArrowUpRight className="h-7 w-7 md:h-10 md:w-10 text-primary-400 group-hover:text-white transition-colors duration-500" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    )
}
