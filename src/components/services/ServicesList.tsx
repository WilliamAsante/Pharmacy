import { useState } from "react"
import { ArrowUpRight, X, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Section } from "@/components/ui/Section"
import { cn } from "@/lib/utils"
import { useServices } from "@/lib/dataHooks"
import { Input } from "@/components/ui/Input"

const categories = ["All", "Prescriptions", "Consultations", "Wellness", "Specialized"]

export function ServicesList() {
    const { data: services = [], isLoading } = useServices()
    const [activeCategory, setActiveCategory] = useState("All")
    const [expandedId, setExpandedId] = useState<number | null>(null)

    // Booking Modal State
    const [bookingService, setBookingService] = useState<string | null>(null)
    const [bookingStep, setBookingStep] = useState<'form' | 'success'>('form')

    const filteredServices = activeCategory === "All"
        ? services
        : services.filter(s => s.category === activeCategory)

    const handleBook = (e: React.FormEvent) => {
        e.preventDefault()
        setBookingStep('success')
    }

    const closeBooking = () => {
        setBookingService(null)
        setBookingStep('form')
    }

    return (
        <Section className="py-20 bg-secondary/20 min-h-[80vh] border-t border-primary-50">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-3 mb-20 md:mb-32 justify-center">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={cn(
                            "px-8 py-3 text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-500 border rounded-full",
                            activeCategory === cat
                                ? "bg-primary-600 text-white border-primary-600 shadow-xl shadow-primary-200"
                                : "bg-white text-neutral-400 border-primary-50 hover:border-primary-200 hover:text-primary-700 hover:shadow-lg hover:shadow-primary-900/5"
                        )}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* List Layout */}
            {isLoading ? (
                <div className="text-primary-300 font-mono text-xs animate-pulse tracking-[0.3em] text-center">PROCESSING SERVICE REGISTRY...</div>
            ) : (
                <div className="space-y-0 border-t border-primary-100 max-w-6xl mx-auto">
                    {filteredServices.map((service) => {
                        const isExpanded = expandedId === service.id
                        return (
                            <div
                                key={service.id}
                                className="group border-b border-primary-100 transition-all duration-700 hover:bg-white/40"
                            >
                                <div
                                    className="py-14 md:py-20 flex flex-col md:flex-row md:items-baseline gap-10 md:gap-20 cursor-pointer px-4 lg:px-0"
                                    onClick={() => setExpandedId(isExpanded ? null : service.id)}
                                >
                                    {/* Category Label */}
                                    <div className="w-40 shrink-0">
                                        <span className="text-[10px] font-bold text-primary-400 uppercase tracking-[0.3em] group-hover:text-primary-600 transition-colors">
                                            {service.category}
                                        </span>
                                    </div>

                                    {/* Main Title */}
                                    <div className="flex-grow">
                                        <h3 className={cn(
                                            "text-4xl md:text-5xl lg:text-7xl font-bold transition-all duration-700 uppercase tracking-tighter leading-none font-serif",
                                            isExpanded ? "text-primary-950" : "text-neutral-300 group-hover:text-primary-900"
                                        )}>
                                            {service.title}
                                        </h3>

                                        {/* Collapsible Content */}
                                        <div className={cn(
                                            "grid grid-cols-1 overflow-hidden transition-all duration-700 ease-in-out",
                                            isExpanded ? "grid-rows-[1fr] opacity-100 pt-10" : "grid-rows-[0fr] opacity-0 pt-0"
                                        )}>
                                            <div className="min-h-0">
                                                <p className="text-xl md:text-2xl text-neutral-500 font-light max-w-3xl leading-relaxed mb-10 border-l-2 border-primary-100 pl-8">
                                                    {service.description}
                                                </p>
                                                <Button
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        setBookingService(service.title)
                                                    }}
                                                    className="rounded-full h-16 px-10 bg-primary-600 text-white hover:bg-primary-500 text-sm font-bold uppercase tracking-widest shadow-xl shadow-primary-200 transition-all hover:scale-105"
                                                >
                                                    Secure Clinical Appointment <ArrowUpRight className="ml-3 h-5 w-5" />
                                                </Button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Interaction Icon */}
                                    <div className="shrink-0 self-start md:self-center">
                                        <div className={cn(
                                            "h-16 w-16 rounded-full border border-primary-50 flex items-center justify-center transition-all duration-500 group-hover:bg-primary-600 group-hover:text-white group-hover:border-primary-600 group-hover:shadow-2xl",
                                            isExpanded ? "bg-primary-600 text-white rotate-45 border-primary-600 shadow-xl shadow-primary-200" : "text-primary-200 bg-white"
                                        )}>
                                            <ArrowUpRight className="h-6 w-6" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}

            {/* Light Mode Booking Modal */}
            {bookingService && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary-950/20 backdrop-blur-xl p-4 animate-in fade-in duration-500">
                    <div className="bg-white border border-primary-50 rounded-[2.5rem] w-full max-w-3xl overflow-hidden shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)] animate-in slide-in-from-bottom-20 duration-500">
                        {bookingStep === 'form' ? (
                            <div className="flex flex-col md:flex-row h-full">
                                {/* Left Decor */}
                                <div className="hidden md:flex w-2/5 bg-primary-50/50 p-12 flex-col justify-between border-r border-primary-100 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100 rounded-full blur-3xl -mr-16 -mt-16"></div>
                                    <div className="text-[10px] font-bold text-primary-600 tracking-[0.3em] relative z-10">REGISTRY SERVICE</div>
                                    <div className="relative z-10">
                                        <h3 className="text-4xl font-bold text-primary-950 uppercase leading-[0.9] mb-4 font-serif tracking-tighter">{bookingService}</h3>
                                        <p className="text-sm text-neutral-500 font-light leading-relaxed">Personalized care starts with a conversation. We've reserved a slot for your wellness needs.</p>
                                    </div>
                                </div>

                                {/* Form */}
                                <form onSubmit={handleBook} className="flex-1 p-8 md:p-12 space-y-10">
                                    <div className="flex justify-between items-center md:hidden mb-10">
                                        <h3 className="text-2xl font-bold text-primary-950 uppercase font-serif">{bookingService}</h3>
                                        <button type="button" onClick={closeBooking}><X className="text-neutral-400 hover:text-primary-600" /></button>
                                    </div>
                                    <div className="hidden md:flex justify-end mb-4">
                                        <button type="button" onClick={closeBooking} className="hover:rotate-90 transition-transform duration-500"><X className="text-neutral-300 h-6 w-6 hover:text-primary-600" /></button>
                                    </div>

                                    <div className="space-y-8">
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-400">Full Legal Name</label>
                                            <Input required className="bg-transparent border-0 border-b border-neutral-100 rounded-none px-0 py-4 text-xl text-primary-950 focus:ring-0 focus:border-primary-500 transition-all placeholder:text-neutral-200 font-light" placeholder="Patient's Full Name" />
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-400">Mobile Contact</label>
                                            <Input required type="tel" className="bg-transparent border-0 border-b border-neutral-100 rounded-none px-0 py-4 text-xl text-primary-950 focus:ring-0 focus:border-primary-500 transition-all placeholder:text-neutral-200 font-light" placeholder="+233 XXX XXX XXX" />
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-400">Target Appointment Date</label>
                                            <Input required type="date" className="bg-transparent border-0 border-b border-neutral-100 rounded-none px-0 py-4 text-xl text-primary-950 focus:ring-0 focus:border-primary-500 transition-all font-light" />
                                        </div>
                                    </div>

                                    <Button type="submit" className="w-full h-16 rounded-full bg-primary-600 text-white hover:bg-primary-500 font-bold uppercase tracking-widest text-sm mt-10 shadow-2xl shadow-primary-200 transition-all hover:scale-[1.02]">
                                        Confirm Clinical Request
                                    </Button>
                                </form>
                            </div>
                        ) : (
                            <div className="p-16 md:p-24 text-center flex flex-col items-center justify-center min-h-[450px] bg-white">
                                <div className="h-20 w-20 rounded-full bg-primary-50 flex items-center justify-center mb-8">
                                    <CheckCircle2 className="h-10 w-10 text-primary-600 animate-in zoom-in-50 duration-500" />
                                </div>
                                <h3 className="text-4xl md:text-5xl font-bold text-primary-950 uppercase mb-6 tracking-tight font-serif">Registry Confirmed</h3>
                                <p className="text-neutral-500 text-lg max-w-sm mx-auto mb-12 font-light leading-relaxed">
                                    Your clinical request has been secured. Our lead pharmacist will reach out to verify your details.
                                </p>
                                <Button onClick={closeBooking} variant="outline" className="border-primary-100 text-primary-700 hover:bg-primary-600 hover:text-white hover:border-primary-600 rounded-full px-12 uppercase tracking-widest text-[10px] h-14 bg-white shadow-sm transition-all">
                                    Return to Services
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </Section>
    )
}
