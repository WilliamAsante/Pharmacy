import { useState, useRef } from "react"
import { MapPin, Phone, Plus, Minus, ArrowRight, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Section } from "@/components/ui/Section"
import { useSiteSettings } from "@/lib/dataHooks"
import { cn } from "@/lib/utils"

export function ContactContent() {
    const { data: settings } = useSiteSettings()

    // Form refs
    const formRef = useRef<HTMLFormElement>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        // Simulate submission delay
        await new Promise(resolve => setTimeout(resolve, 1000))
        setIsSubmitting(false)
        setSubmitted(true)
        if (formRef.current) formRef.current.reset()
        setTimeout(() => setSubmitted(false), 5000)
    }

    // FAQ Data
    const faqs = [
        { q: "Do I need an appointment for a consultation?", a: "While we welcome walk-ins, we recommend booking an appointment for specialized consultations to ensure dedicated time with our pharmacists." },
        { q: "Can I refill my prescription online?", a: "Yes, you can easily request refills through our website. Simply visit the 'Refill' section, upload your prescription or enter details, and we'll process it for pickup or delivery." },
        { q: "How secure is my data in the dashboard?", a: "We use 256-bit encryption and HIPAA-compliant storage for all clinical data. Your information is only accessible by authorized clinical staff." },
        { q: "Is home delivery available for medications?", a: "Yes, we offer secure home delivery for most medications within our service area. Delivery fees may apply depending on your location." },
    ]

    return (
        <div className="bg-background selection:bg-primary-100 selection:text-primary-900">
            {/* Header Section */}
            <div className="relative pt-20 pb-24 text-center container mx-auto px-6">
                <span className="text-primary-600 font-bold tracking-[0.3em] uppercase text-xs mb-6 block">Contact Us</span>
                <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-6 text-primary-950 font-serif leading-none uppercase">Get In Touch</h1>
                <p className="text-neutral-500 max-w-2xl mx-auto text-xl leading-relaxed font-light">
                    We're here to listen, advise, and support your health journey. Choose your preferred method of contact below.
                </p>
            </div>

            {/* Section 1: Get In Touch (Form + Info) */}
            <Section className="py-20 md:py-32 bg-white rounded-[4rem] mx-4 lg:mx-10 shadow-2xl shadow-primary-900/5 border border-primary-50">
                <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 container mx-auto">
                    {/* Left: Form */}
                    <div className="lg:col-span-7">
                        <div className="space-y-4 mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold text-primary-950 tracking-tighter font-serif uppercase">Your Message</h2>
                            <p className="text-neutral-500 font-light text-lg">Send us a secure message and our team will respond within 2 hours.</p>
                        </div>

                        {submitted ? (
                            <div className="bg-primary-50 text-primary-900 p-12 rounded-[2rem] border border-primary-100 flex flex-col items-center text-center gap-6 animate-in zoom-in-95 duration-500">
                                <div className="h-20 w-20 rounded-full bg-white flex items-center justify-center shadow-lg">
                                    <CheckCircle2 className="h-10 w-10 text-primary-600" />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="font-bold text-3xl font-serif">Message Received</h3>
                                    <p className="text-neutral-600 font-light text-lg">Thank you for reaching out. A member of our team will contact you shortly.</p>
                                    <Button variant="outline" className="rounded-full border-primary-200 text-primary-700 mt-4 hover:bg-primary-600 hover:text-white" onClick={() => setSubmitted(false)}>Send Another Message</Button>
                                </div>
                            </div>
                        ) : (
                            <form ref={formRef} onSubmit={handleSubmit} className="space-y-16">
                                <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
                                    <div className="space-y-3 group">
                                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-400">Full Name</label>
                                        <input
                                            required
                                            className="w-full border-b border-neutral-100 py-4 text-xl focus:outline-none focus:border-primary-500 transition-all bg-transparent placeholder:text-neutral-200 text-primary-950 font-light"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div className="space-y-3 group">
                                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-400">Email Address</label>
                                        <input
                                            required
                                            type="email"
                                            className="w-full border-b border-neutral-100 py-4 text-xl focus:outline-none focus:border-primary-500 transition-all bg-transparent placeholder:text-neutral-200 text-primary-950 font-light"
                                            placeholder="hello@vitasana.com"
                                        />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
                                    <div className="space-y-3 group relative">
                                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-400">Reason for message</label>
                                        <select className="w-full border-b border-neutral-100 py-4 text-xl focus:outline-none focus:border-primary-500 transition-all bg-transparent appearance-none cursor-pointer text-primary-900 font-light">
                                            <option>General Support</option>
                                            <option>Refill Management</option>
                                            <option>Health Advice</option>
                                            <option>Business/Partnership</option>
                                        </select>
                                        <div className="absolute right-0 bottom-5 pointer-events-none">
                                            <Plus className="h-4 w-4 text-primary-300" />
                                        </div>
                                    </div>
                                    <div className="space-y-3 group">
                                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-400">Active Phone</label>
                                        <input
                                            type="tel"
                                            className="w-full border-b border-neutral-100 py-4 text-xl focus:outline-none focus:border-primary-500 transition-all bg-transparent placeholder:text-neutral-200 text-primary-950 font-light"
                                            placeholder="+233 (55) 000-0000"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-3 group">
                                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-400">Message</label>
                                    <textarea
                                        required
                                        rows={2}
                                        className="w-full border-b border-neutral-100 py-4 text-xl focus:outline-none focus:border-primary-500 transition-all bg-transparent placeholder:text-neutral-200 resize-none text-primary-950 font-light"
                                        placeholder="Briefly describe how we can assist..."
                                    />
                                </div>

                                <div className="pt-6 flex justify-end">
                                    <Button
                                        size="lg"
                                        className="rounded-full px-12 bg-primary-600 hover:bg-primary-500 text-white h-16 text-sm font-bold uppercase tracking-widest shadow-2xl shadow-primary-200 transition-all hover:scale-105"
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? "Sending..." : "Send Message"}
                                    </Button>
                                </div>
                            </form>
                        )}
                    </div>

                    {/* Right: Info */}
                    <div className="lg:col-span-4 lg:col-start-9 space-y-16 pt-12 lg:pt-24 lg:pl-12 border-t lg:border-t-0 lg:border-l border-primary-50">
                        <div className="space-y-6">
                            <h3 className="font-bold text-xl flex items-center gap-4 text-primary-950 font-serif">
                                <span className="bg-primary-50 text-primary-600 p-3 rounded-xl shadow-sm"><Phone className="h-5 w-5" /></span>
                                Call Us
                            </h3>
                            <p className="text-neutral-500 text-base leading-relaxed font-light">
                                Fast-access professional assistance directly from our pharmacists.
                            </p>
                            <a href={`tel:${settings?.phone}`} className="text-primary-700 font-bold block hover:text-primary-500 transition-colors text-2xl font-serif">
                                {settings?.phone || "024 350 8690"}
                            </a>
                        </div>

                        <div className="space-y-6">
                            <h3 className="font-bold text-xl flex items-center gap-4 text-primary-950 font-serif">
                                <span className="bg-primary-50 text-primary-600 p-3 rounded-xl shadow-sm"><MapPin className="h-5 w-5" /></span>
                                Visit Us
                            </h3>
                            <p className="text-neutral-500 text-base leading-relaxed font-light">
                                Professional wellness center for in-person support and pickups.
                            </p>
                            <address className="text-primary-700 font-bold not-italic text-2xl font-serif leading-tight">
                                {(settings as any)?.address || "Market Square Road, Mpraeso, Ghana"}
                            </address>
                        </div>

                        <div className="space-y-6 pt-6">
                            <Button variant="link" className="text-primary-600 font-bold flex items-center gap-3 hover:gap-5 transition-all p-0 h-auto text-sm uppercase tracking-[0.2em]" asChild>
                                <a href="https://wa.me/233243508690">Open Direct WhatsApp <ArrowRight className="h-5 w-5" /></a>
                            </Button>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Section 2: Map placeholder */}
            <div className="w-full h-[500px] lg:h-[700px] bg-secondary border-y border-primary-50 relative group overflow-hidden mt-10">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15868.558742841312!2d-0.7424982633005886!3d6.586676127393246!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdfeb6d95393049%3A0xc3f837bd35deb27!2sMpraeso!5e0!3m2!1sen!2sgh!4v1707990000000!5m2!1sen!2sgh"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full opacity-80 mix-blend-multiply grayscale-[0.3] hover:grayscale-0 hover:opacity-100 transition-all duration-1000"
                ></iframe>
                <div className="absolute bottom-12 right-12 z-10">
                    <div className="bg-white px-8 py-4 rounded-full shadow-2xl border border-primary-50 flex items-center gap-4">
                        <div className="w-3 h-3 rounded-full bg-primary-500 animate-pulse"></div>
                        <span className="text-xs font-bold text-primary-950 uppercase tracking-widest">Live Operations Center</span>
                    </div>
                </div>
            </div>

            {/* Section 3: FAQ */}
            <Section className="py-24 md:py-32 container mx-auto px-6">
                <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
                    <div className="lg:col-span-12 md:max-w-2xl">
                        <div className="space-y-6">
                            <span className="text-primary-600 font-bold tracking-[0.3em] uppercase text-xs block">Common Questions</span>
                            <h2 className="text-5xl md:text-7xl font-bold text-primary-950 leading-tight font-serif uppercase tracking-tighter">
                                Support & <br /><span className="text-neutral-300 italic">Guidance.</span>
                            </h2>
                        </div>
                    </div>
                    <div className="lg:col-span-12 grid md:grid-cols-2 gap-x-20 gap-y-4">
                        {faqs.map((faq, idx) => (
                            <FAQItem key={idx} question={faq.q} answer={faq.a} />
                        ))}
                    </div>
                </div>
            </Section>
        </div>
    )
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className="border-b border-primary-50 group">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full py-10 flex items-center justify-between group text-left"
            >
                <span className="text-2xl font-bold text-primary-900 group-hover:text-primary-600 transition-colors pr-10 font-serif">
                    {question}
                </span>
                <span className={cn(
                    "shrink-0 h-12 w-12 rounded-2xl border border-primary-50 flex items-center justify-center transition-all duration-500",
                    isOpen ? 'bg-primary-600 border-primary-600 text-white rotate-180 shadow-lg shadow-primary-200' : 'bg-white text-primary-300 group-hover:border-primary-300 group-hover:text-primary-900 group-hover:shadow-lg'
                )}>
                    {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                </span>
            </button>
            <div className={cn(
                "overflow-hidden transition-all duration-500 ease-in-out",
                isOpen ? 'max-h-80 opacity-100 pb-10' : 'max-h-0 opacity-0'
            )}>
                <p className="text-neutral-500 leading-relaxed text-lg pr-12 font-light">
                    {answer}
                </p>
            </div>
        </div>
    )
}
