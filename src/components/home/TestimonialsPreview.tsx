import { Star, Quote } from "lucide-react"
import { Section } from "@/components/ui/Section"

const testimonials = [
    {
        name: "Sarah Akoto",
        role: "Patient",
        text: "The pharmacists here are incredibly knowledgeable and patient. They took the time to explain my medication interactions in a way I could understand.",
        rating: 5,
        initial: "S"
    },
    {
        name: "Kwame Mensah",
        role: "Customer",
        text: "Excellent service! I used the online refill request and my order was ready for pickup when I arrived. Very efficient and professional.",
        rating: 5,
        initial: "K"
    },
]

export function TestimonialsPreview() {
    return (
        <Section className="py-32 bg-secondary/30 border-t border-primary-50" container={false}>
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8 border-b border-primary-100 pb-16">
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <span className="h-px w-12 bg-primary-600"></span>
                            <span className="text-primary-600 font-bold tracking-[0.3em] uppercase text-xs">Testimonials</span>
                        </div>
                        <h2 className="text-5xl md:text-7xl font-bold text-primary-950 leading-[0.9] tracking-tighter font-serif uppercase">
                            Trusted By <br />
                            <span className="text-neutral-300 italic">Thousands.</span>
                        </h2>
                    </div>
                    <p className="text-neutral-500 text-xl max-w-sm text-right leading-relaxed font-light hidden md:block border-r-2 border-primary-100 pr-8">
                        Your health journey is our shared story. See what our community has to say about their care.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
                    {testimonials.map((t, i) => (
                        <div key={i} className="group relative pt-12 md:pt-0">
                            {/* Giant Quote Mark */}
                            <Quote className="absolute -top-6 left-0 h-32 w-32 text-primary-100/40 rotate-180 -translate-x-4 pointer-events-none group-hover:text-primary-200/50 transition-colors duration-700" />

                            <div className="relative z-10 space-y-10">
                                <p className="text-2xl md:text-3xl lg:text-4xl font-medium text-primary-900/80 leading-snug group-hover:text-primary-950 transition-colors duration-700 font-serif">
                                    "{t.text}"
                                </p>

                                <div className="flex items-center gap-6 pt-10 border-t border-primary-100 group-hover:border-primary-300 transition-colors">
                                    <div className="h-20 w-20 rounded-2xl border border-primary-100 flex items-center justify-center text-3xl font-bold text-primary-900 bg-white group-hover:bg-primary-600 group-hover:text-white group-hover:shadow-2xl group-hover:shadow-primary-200 transition-all duration-500 rotate-3 group-hover:rotate-0">
                                        {t.initial}
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xl font-bold text-primary-950 uppercase tracking-widest font-serif">{t.name}</p>
                                        <p className="text-xs font-bold text-primary-600 uppercase tracking-widest">{t.role}</p>
                                    </div>
                                    <div className="ml-auto flex gap-1.5 bg-primary-50 px-4 py-2 rounded-full">
                                        {[...Array(t.rating)].map((_, i) => (
                                            <Star key={i} className="fill-primary-500 text-primary-500 h-3.5 w-3.5" />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    )
}
