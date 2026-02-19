import { MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Section } from "@/components/ui/Section"

export function ContactPreview() {
    return (
        <Section className="py-0 bg-background overflow-hidden border-t border-primary-100" container={false}>
            <div className="grid lg:grid-cols-2">
                {/* Info Panel */}
                <div className="bg-primary-50/50 p-12 lg:p-24 flex flex-col justify-center relative overflow-hidden group">
                    {/* Background Glow */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

                    <div className="relative z-10">
                        <span className="text-primary-600 font-bold tracking-[0.2em] uppercase text-xs mb-6 block">Visit Our Center</span>
                        <h2 className="text-5xl lg:text-7xl font-black text-foreground mb-16 tracking-tighter uppercase leading-[0.9]">
                            Always <br /> <span className="text-primary-500">Here.</span>
                        </h2>

                        <div className="space-y-12">
                            <div className="flex gap-8 group/item">
                                <div className="h-14 w-14 rounded-full border border-primary-200 bg-white flex items-center justify-center text-primary-600 shrink-0 group-hover/item:bg-primary-600 group-hover/item:text-white transition-all duration-300 shadow-sm">
                                    <MapPin className="h-6 w-6" />
                                </div>
                                <div className="space-y-2">
                                    <p className="text-xs font-bold uppercase tracking-widest text-primary-400">Location</p>
                                    <p className="text-2xl font-medium text-foreground leading-tight">Market Square Road <br /> Mpraeso, Ghana</p>
                                </div>
                            </div>

                            <div className="flex gap-8 group/item">
                                <div className="h-14 w-14 rounded-full border border-primary-200 bg-white flex items-center justify-center text-primary-600 shrink-0 group-hover/item:bg-primary-600 group-hover/item:text-white transition-all duration-300 shadow-sm">
                                    <Clock className="h-6 w-6" />
                                </div>
                                <div className="space-y-2">
                                    <p className="text-xs font-bold uppercase tracking-widest text-primary-400">Opening Hours</p>
                                    <div className="flex flex-col gap-1">
                                        <p className="text-lg text-foreground font-light"><span className="font-bold text-primary-800">Mon - Fri:</span> 8:00 AM - 9:00 PM</p>
                                        <p className="text-lg text-neutral-500 font-light"><span className="font-bold text-primary-800">Sat - Sun:</span> 9:00 AM - 6:00 PM</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 pt-8">
                                <Button className="h-14 rounded-full bg-primary-600 text-white hover:bg-primary-700 px-8 text-sm font-bold uppercase tracking-widest shadow-lg shadow-primary-200" asChild>
                                    <a href="tel:0243508690">Call Now</a>
                                </Button>
                                <Button variant="outline" className="h-14 rounded-full border-primary-200 text-primary-700 hover:bg-primary-50 px-8 text-sm font-bold uppercase tracking-widest" asChild>
                                    <a href="https://wa.me/233243508690">WhatsApp Us</a>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Map Panel */}
                <div className="relative h-[500px] lg:h-auto bg-secondary border-t lg:border-t-0 lg:border-l border-primary-100 group overflow-hidden">
                    <iframe
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        loading="lazy"
                        allowFullScreen
                        title="map"
                        className="opacity-90 grayscale-[0.2] transition-all duration-700 group-hover:grayscale-0 group-hover:opacity-100"
                        src="https://maps.google.com/maps?q=ASM+PHARMACY+LIMITED&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    ></iframe>

                    {/* Map Overlay Button */}
                    <div className="absolute bottom-8 right-8 pointer-events-none group-hover:opacity-0 transition-opacity duration-300">
                        <div className="bg-black/80 backdrop-blur-md text-white px-6 py-3 rounded-full flex items-center gap-3 border border-white/10">
                            <span className="text-xs font-bold uppercase tracking-widest">Interact</span>
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    )
}
