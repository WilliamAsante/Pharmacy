import { Link } from "react-router-dom"
import { ArrowRight, ArrowUpRight, Baby, Syringe, Heart, Stethoscope, Pill, Activity, Apple, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Section } from "@/components/ui/Section"
import { useServices } from "@/lib/dataHooks"
import { cn } from "@/lib/utils"

const iconMap: Record<string, any> = { Pill, Activity, Syringe, Baby, Heart, Apple, Stethoscope, CheckCircle2 }

export function FeaturedServices() {
    const { data: services = [] } = useServices()
    const featured = services.slice(0, 4)

    return (
        <Section className="py-40 bg-background overflow-hidden relative" container={false}>
            {/* Background Texture - Soft Organic Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.05),transparent_40%)] pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-12">
                    <div className="space-y-8">
                        <div className="flex items-center gap-4">
                            <span className="h-px w-12 bg-primary-600"></span>
                            <span className="text-primary-600 font-bold tracking-[0.4em] uppercase text-[10px]">Our Healthcare</span>
                        </div>
                        <h2 className="text-6xl md:text-9xl font-black text-primary-950 leading-[0.85] tracking-tighter font-serif uppercase">
                            Expert <br />
                            <span className="text-neutral-300 italic font-medium">Care.</span>
                        </h2>
                    </div>
                    <Button variant="link" className="text-primary-900 hover:text-primary-600 text-xs uppercase tracking-[0.4em] font-bold group h-auto p-0 border-b border-primary-50 pb-2" asChild>
                        <Link to="/services">
                            View All Services <ArrowRight className="ml-4 h-5 w-5 group-hover:translate-x-3 transition-transform" />
                        </Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {featured.map((item, index) => {
                        const Icon = iconMap[item.icon] || Pill
                        return (
                            <div
                                key={index}
                                className={cn(
                                    "group relative bg-white border border-primary-50 p-10 md:p-14 flex flex-col justify-between transition-all duration-700 hover:border-primary-200 hover:shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)] overflow-hidden rounded-[3.5rem]",
                                    "h-[500px] md:h-[650px]",
                                    index === 0 && "lg:col-span-2 lg:bg-secondary/20",
                                )}
                            >
                                {/* Decorative Hover Circle */}
                                <div className="absolute top-0 right-0 w-48 h-48 bg-primary-50 rounded-full blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -mr-24 -mt-24"></div>

                                <div className="absolute top-10 right-10 opacity-0 group-hover:opacity-100 transition-all duration-700 transform group-hover:-translate-y-2">
                                    <div className="h-14 w-14 rounded-full border border-primary-100 flex items-center justify-center text-primary-600 hover:bg-primary-600 hover:text-white transition-all">
                                        <ArrowUpRight className="h-6 w-6" />
                                    </div>
                                </div>

                                <div className="mb-auto relative z-10">
                                    <div className="h-20 w-20 rounded-2xl bg-white flex items-center justify-center text-primary-600 mb-10 border border-primary-50 shadow-sm group-hover:bg-primary-950 group-hover:text-white group-hover:shadow-2xl transition-all duration-700">
                                        <Icon className="h-10 w-10" />
                                    </div>
                                    <span className="text-[10px] font-bold text-primary-300 uppercase tracking-[0.3em] block mb-4 border-l-2 border-primary-50 pl-4">Service / 0{index + 1}</span>
                                </div>

                                <div className="relative z-10">
                                    <h3 className={cn(
                                        "font-black text-primary-950 uppercase tracking-tighter mb-8 group-hover:translate-y-[-16px] transition-transform duration-1000 font-serif leading-none",
                                        index === 0 ? "text-5xl md:text-8xl" : "text-4xl"
                                    )}>
                                        {item.title.split(" ").map((word, i) => (
                                            <span key={i} className="block">{word}</span>
                                        ))}
                                    </h3>

                                    <p className="text-neutral-400 font-light leading-relaxed max-w-sm opacity-0 transform translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-1000 delay-100 text-xl font-serif italic">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </Section>
    )
}
