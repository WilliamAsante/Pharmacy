import { Link } from "react-router-dom"
import { ServicesList } from "@/components/services/ServicesList"
import { ContactPreview } from "@/components/home/ContactPreview"

export function ServicesPage() {
    return (
        <div className="flex flex-col bg-background text-foreground min-h-screen pt-24 pb-0 selection:bg-primary-100 selection:text-primary-900">
            {/* Page Header */}
            <div className="relative pt-20 pb-24 text-center container mx-auto px-6">
                <div className="absolute top-0 inset-x-0 h-px bg-primary-100/50"></div>
                <span className="text-primary-600 font-bold tracking-[0.3em] uppercase text-xs mb-6 block">Expert Health Care</span>
                <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-6 text-primary-950 font-serif leading-none uppercase">Our Services</h1>
                <p className="text-neutral-500 max-w-2xl mx-auto text-xl leading-relaxed mb-10 font-light pr-4">
                    Expert health services focused on your well-being. Modern care you can trust.
                </p>
                <div className="flex items-center justify-center gap-3 text-neutral-400 text-xs tracking-widest uppercase font-bold">
                    <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
                    <span className="text-primary-200">/</span>
                    <span className="text-primary-800">Our Services</span>
                </div>
            </div>

            <ServicesList />

            <div className="bg-background pt-10">
                <ContactPreview />
            </div>
        </div>
    )
}
