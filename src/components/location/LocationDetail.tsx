import { MapPin, Navigation } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Section } from "@/components/ui/Section"

export function LocationDetail() {
    return (
        <div>
            <Section className="pb-0" container={false}>
                <div className="w-full h-[600px] md:h-[750px] bg-secondary relative grayscale-[0.2] contrast-[0.9] hover:grayscale-0 transition-all duration-1000">
                    <iframe
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        loading="lazy"
                        title="map"
                        className="mix-blend-multiply opacity-80"
                        src="https://maps.google.com/maps?q=ASM+PHARMACY+LIMITED&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    ></iframe>

                    <div className="absolute bottom-12 left-1/2 -translate-x-1/2 bg-white rounded-[2.5rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)] border border-primary-50 p-10 flex flex-col md:flex-row items-center gap-10 max-w-3xl w-[90%] md:w-auto animate-in slide-in-from-bottom-10 duration-700">
                        <div className="h-20 w-20 rounded-[2rem] bg-primary-50 flex items-center justify-center text-primary-600 shrink-0 shadow-sm border border-primary-100 rotate-3 group-hover:rotate-0 transition-transform">
                            <MapPin className="h-10 w-10" />
                        </div>
                        <div className="text-center md:text-left space-y-2">
                            <div className="flex items-center gap-2 justify-center md:justify-start">
                                <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></span>
                                <span className="text-[10px] font-bold text-primary-400 uppercase tracking-widest">Active Hub</span>
                            </div>
                            <h3 className="text-3xl font-bold text-primary-950 font-serif leading-none uppercase">ASM Practice HQ</h3>
                            <p className="text-neutral-500 font-light text-lg">Market Square Road, Mpraeso, Ghana</p>
                        </div>
                        <Button className="w-full md:w-auto shrink-0 h-16 px-10 rounded-full bg-primary-600 text-white hover:bg-primary-500 font-bold uppercase tracking-widest text-sm shadow-xl shadow-primary-200" asChild>
                            <a href="https://maps.google.com/?cid=11951490727926033513" target="_blank" rel="noopener noreferrer">
                                <Navigation className="mr-3 h-5 w-5" /> Travel Route
                            </a>
                        </Button>
                    </div>
                </div>
            </Section>
        </div>
    )
}
