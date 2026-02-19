import { Link } from "react-router-dom"
import { TestimonialList } from "@/components/testimonials/TestimonialList"

export function TestimonialsPage() {
    return (
        <div className="flex flex-col bg-background text-foreground min-h-screen pt-24 pb-20">
            {/* Custom Header */}
            <div className="relative pt-12 pb-20 container mx-auto px-4 text-center bg-secondary/30 rounded-3xl mb-12">
                <div className="absolute top-0 inset-x-0 h-px bg-primary-100"></div>

                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 text-foreground font-serif">Client Stories</h1>
                <p className="text-neutral-500 max-w-xl mx-auto text-lg leading-relaxed mb-8 font-light">
                    Real experiences from our community.
                </p>

                <div className="flex items-center justify-center gap-2 text-neutral-400 text-sm tracking-widest uppercase">
                    <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
                    <span>/</span>
                    <span className="text-primary-700 font-bold">Stories</span>
                </div>
            </div>

            <TestimonialList />
        </div>
    )
}
