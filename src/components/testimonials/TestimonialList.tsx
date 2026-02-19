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
    {
        name: "Ama Osei",
        role: "Regular",
        text: "I trust ASM with all my family's prescriptions. Their advice on pediatric care has been invaluable for my newborn.",
        rating: 5,
        initial: "A"
    },
    {
        name: "John Tetteh",
        role: "Patient",
        text: "The health screenings are so convenient. Caught my high blood pressure early thanks to their routine checks.",
        rating: 5,
        initial: "J"
    },
    {
        name: "Esi Mensah",
        role: "Wellness Client",
        text: "Love their selection of vitamins and the personalized nutrition advice. My energy levels have never been better.",
        rating: 5,
        initial: "E"
    },
    {
        name: "David K.",
        role: "Customer",
        text: "Fast, reliable, and always friendly. The best pharmacy experience in the region hands down.",
        rating: 5,
        initial: "D"
    }
]

export function TestimonialList() {
    return (
        <Section className="py-0 bg-background min-h-screen" container={false}>
            <div className="container mx-auto px-4 pb-20">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <div
                            key={i}
                            className="group relative bg-white border border-secondary shadow-lg p-10 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between h-full rounded-2xl overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Quote className="h-24 w-24 text-primary-500 rotate-180" />
                            </div>

                            <Quote className="h-8 w-8 text-primary-300 mb-6 group-hover:text-primary-500 transition-colors relative z-10" />

                            <p className="text-xl text-neutral-600 font-light leading-relaxed mb-8 flex-grow relative z-10 italic">
                                "{t.text}"
                            </p>

                            <div className="pt-8 border-t border-secondary flex items-center gap-4 relative z-10">
                                <div className="h-12 w-12 rounded-full bg-secondary text-primary-800 font-bold flex items-center justify-center border border-primary-100 group-hover:bg-primary-500 group-hover:text-white transition-colors duration-300 shadow-inner">
                                    {t.name[0]}
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-foreground uppercase tracking-wider">{t.name}</p>
                                    <p className="text-xs font-mono text-primary-600 mt-1">{t.role}</p>
                                </div>
                                <div className="ml-auto flex gap-0.5">
                                    {[...Array(t.rating)].map((_, i) => (
                                        <Star key={i} className="fill-accent text-accent h-3 w-3 opacity-60 group-hover:opacity-100 transition-opacity" />
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-20 text-center border-t border-secondary pt-12">
                    <p className="text-neutral-500 text-sm font-mono uppercase tracking-widest mb-4">Want to share your story?</p>
                    <a href="/contact" className="inline-block text-primary-700 font-bold border-b-2 border-primary-200 pb-1 hover:text-primary-500 hover:border-primary-500 transition-colors">
                        Leave a Review
                    </a>
                </div>
            </div>
        </Section>
    )
}
