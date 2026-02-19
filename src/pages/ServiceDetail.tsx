import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import { CheckCircle2, Calendar, Phone, ArrowLeft, Pill, Clock } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Card, CardContent } from "@/components/ui/Card"
import { Section } from "@/components/ui/Section"
import { getAll, type Service } from "@/lib/dataStore"

export function ServiceDetailPage() {
    const { id } = useParams<{ id: string }>()
    const [service, setService] = useState<Service | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        if (!id) return
        const services = getAll<Service>("services")
        const found = services.find(s => s.id === parseInt(id))
        setService(found || null)
        setIsLoading(false)
    }, [id])

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh] bg-background">
                <div className="text-center">
                    <div className="animate-spin h-10 w-10 border-2 border-primary-500 border-t-transparent rounded-full mx-auto mb-6"></div>
                    <p className="text-neutral-500 font-mono text-xs uppercase tracking-widest">Accessing Clinical Registry...</p>
                </div>
            </div>
        )
    }

    if (!service) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8 bg-background">
                <div className="text-center">
                    <h2 className="text-5xl font-bold text-primary-950 font-serif mb-4">Registry Entry Not Found</h2>
                    <p className="text-neutral-500 font-light">The requested service file could not be located in our clinical database.</p>
                </div>
                <Button asChild className="rounded-full bg-primary-600 hover:bg-primary-500 px-8">
                    <Link to="/services" className="flex items-center gap-2">
                        <ArrowLeft className="h-4 w-4" /> Back to Services
                    </Link>
                </Button>
            </div>
        )
    }

    return (
        <div className="flex flex-col bg-background min-h-screen">
            {/* Dynamic Hero */}
            <div className="relative pt-32 pb-24 overflow-hidden bg-secondary/30">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.05),transparent_50%)] pointer-events-none"></div>
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <div className="flex items-center justify-center gap-4 mb-8">
                        <Link to="/services" className="text-neutral-400 hover:text-primary-600 transition-colors flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
                            <ArrowLeft className="h-4 w-4" /> Services
                        </Link>
                        <span className="text-primary-200">/</span>
                        <span className="text-primary-600 text-xs font-bold uppercase tracking-widest">{service.category}</span>
                    </div>
                    <h1 className="text-5xl md:text-8xl font-black text-primary-950 font-serif uppercase tracking-tighter leading-none mb-10">
                        {service.title}
                    </h1>
                    <div className="flex flex-wrap justify-center gap-6">
                        <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-full border border-primary-50 text-neutral-600 shadow-sm">
                            <Clock className="h-4 w-4 text-primary-500" />
                            <span className="text-sm font-medium">Approx. 30-45 mins</span>
                        </div>
                        <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-full border border-primary-50 text-neutral-600 shadow-sm">
                            <Pill className="h-4 w-4 text-primary-500" />
                            <span className="text-sm font-medium">Certified Clinician Required</span>
                        </div>
                    </div>
                </div>
            </div>

            <Section className="py-20">
                <div className="grid lg:grid-cols-12 gap-16">
                    {/* Main Content */}
                    <div className="lg:col-span-7 space-y-16">
                        <div className="space-y-8">
                            <h2 className="text-3xl font-bold text-primary-950 font-serif border-l-4 border-primary-500 pl-8">Service Overview</h2>
                            <p className="text-xl text-neutral-600 leading-relaxed font-light">
                                {service.description}
                            </p>
                            <p className="text-neutral-500 text-lg leading-relaxed">
                                Our clinical approach to {service.title} is designed with a patient-first methodology. We ensure that every interaction is backed by evidence-based practices and delivered with the utmost care and professionalism.
                            </p>
                        </div>

                        <div className="bg-primary-50/50 rounded-[2.5rem] p-10 md:p-14 border border-primary-100 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100 rounded-full blur-[100px] opacity-20 -mr-32 -mt-32"></div>
                            <h3 className="text-2xl font-bold text-primary-900 mb-10 font-serif relative z-10">What to Expect During Your Session</h3>
                            <ul className="grid gap-6 relative z-10">
                                <li className="flex items-start gap-4">
                                    <div className="h-8 w-8 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                                        <CheckCircle2 className="h-5 w-5 text-primary-600" />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-lg font-bold text-primary-950">Expert Professional Care</p>
                                        <p className="text-neutral-500 font-light">One-on-one time with a fully certified and licensed pharmaceutical clinician.</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="h-8 w-8 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                                        <CheckCircle2 className="h-5 w-5 text-primary-600" />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-lg font-bold text-primary-950">Absolute Privacy</p>
                                        <p className="text-neutral-500 font-light">All consultations are held in our secure, private wellness rooms for your comfort.</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="h-8 w-8 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                                        <CheckCircle2 className="h-5 w-5 text-primary-600" />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-lg font-bold text-primary-950">Holistic Assessment</p>
                                        <p className="text-neutral-500 font-light">A comprehensive review of your health profile to ensure the best possible treatment plan.</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Sidebar Card */}
                    <div className="lg:col-span-5">
                        <Card className="sticky top-28 shadow-2xl shadow-primary-900/5 border-primary-100 overflow-hidden rounded-[2rem]">
                            <div className="bg-primary-950 p-10 text-white relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-800 rounded-full blur-3xl opacity-30 -mr-16 -mt-16"></div>
                                <h3 className="text-2xl font-bold flex items-center gap-3 font-serif relative z-10">
                                    <Calendar className="h-6 w-6 text-primary-400" /> Secure a Slot
                                </h3>
                                <p className="text-primary-100/60 mt-2 text-sm font-light relative z-10">Schedule a dedicated clinical session with our specialists.</p>
                            </div>
                            <CardContent className="p-10 space-y-8 bg-white">
                                <p className="text-neutral-500 leading-relaxed font-light">
                                    Book your appointment for <span className="text-primary-900 font-bold">{service.title}</span> today. Early slots are recommended for chronic management sessions.
                                </p>

                                <div className="space-y-4">
                                    <Button className="w-full h-16 rounded-full bg-primary-600 text-white hover:bg-primary-500 font-bold uppercase tracking-widest shadow-xl shadow-primary-200" asChild>
                                        <Link to="/contact">
                                            Request Booking Now
                                        </Link>
                                    </Button>
                                    <Button className="w-full h-16 rounded-full border-primary-100 text-primary-950 hover:bg-primary-50 font-bold uppercase tracking-widest transition-all" variant="outline" asChild>
                                        <a href="tel:0243508690">
                                            <Phone className="h-5 w-5 mr-2 text-primary-500" /> Urgent Inquiry
                                        </a>
                                    </Button>
                                </div>
                                <p className="text-center text-[10px] text-neutral-400 uppercase tracking-widest font-bold">Walk-ins observed based on availability</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </Section>
        </div>
    )
}
