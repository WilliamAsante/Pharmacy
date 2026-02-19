import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { useSiteSettings } from "@/lib/dataHooks"

export function Footer() {
    const { data: settings } = useSiteSettings()

    const weekdays = settings?.weekdays_hours || "8:00 AM - 9:00 PM"
    const sat = (settings as any)?.saturday_hours || "9:00 AM - 6:00 PM"
    const sun = (settings as any)?.sunday_hours || "Closed"

    // Helper to format Sunday
    const sunDisplay = sun === 'Closed' ? 'Closed' : sun

    return (
        <footer className="bg-neutral-950 text-white pt-32 pb-12 overflow-hidden relative selection:bg-primary-500 selection:text-white">
            {/* Background elements */}
            <div className="absolute top-0 inset-x-0 h-px bg-white/5"></div>
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-600/5 rounded-full blur-[160px] pointer-events-none"></div>
            <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-primary-900/5 rounded-full blur-[140px] pointer-events-none"></div>

            <div className="container mx-auto px-8 relative z-10">
                {/* Top Section */}
                <div className="grid lg:grid-cols-2 gap-24 mb-32 items-end">
                    <div className="space-y-10">
                        <div className="flex items-center gap-4">
                            <span className="h-px w-12 bg-primary-600"></span>
                            <span className="text-primary-600 font-bold tracking-[0.4em] uppercase text-[10px]">Stay Connected</span>
                        </div>
                        <h2 className="text-6xl md:text-9xl font-black tracking-tighter leading-[0.85] font-serif uppercase">
                            EXPERT <br />
                            <span className="text-neutral-800 italic font-medium">CARE.</span>
                        </h2>
                        <p className="text-neutral-500 text-2xl max-w-xl mt-8 font-light leading-relaxed">
                            Expert pharmacy services for your health and well-being. Professional care you can trust.
                        </p>
                    </div>

                    <div className="lg:pl-16">
                        <div className="relative group max-w-lg">
                            <div className="absolute -inset-1 bg-primary-600 rounded-[2rem] opacity-0 group-hover:opacity-20 transition duration-1000 blur-2xl"></div>
                            <div className="relative flex items-center bg-neutral-900 border border-white/5 rounded-[2.5rem] p-3 transition-all duration-500 focus-within:border-primary-600/50 shadow-2xl">
                                <Input
                                    className="border-none bg-transparent placeholder:text-neutral-700 text-white focus-visible:ring-0 focus-visible:ring-offset-0 h-20 pl-8 text-xl font-light"
                                    placeholder="Your email address..."
                                />
                                <Button size="lg" className="rounded-[2rem] h-16 px-12 bg-primary-600 text-white hover:bg-primary-500 shadow-2xl shadow-primary-950 font-bold uppercase tracking-widest text-[10px]">
                                    Subscribe <ArrowRight className="ml-3 h-4 w-4" />
                                </Button>
                            </div>
                            <p className="text-[10px] text-neutral-600 font-bold uppercase tracking-widest mt-6 ml-6">Your information is secure</p>
                        </div>
                    </div>
                </div>

                {/* Middle Section */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-20 gap-x-12 border-t border-white/5 pt-24 mb-32">
                    {/* Navigation */}
                    <div className="space-y-10">
                        <h4 className="text-[10px] font-bold tracking-[0.4em] text-primary-600 uppercase">Home</h4>
                        <ul className="space-y-6">
                            <li><Link to="/about" className="text-2xl text-neutral-400 hover:text-white transition-all font-serif">About Us</Link></li>
                            <li><Link to="/services" className="text-2xl text-neutral-400 hover:text-white transition-all font-serif">Services</Link></li>
                            <li><Link to="/health-info" className="text-2xl text-neutral-400 hover:text-white transition-all font-serif">Health Info</Link></li>
                            <li><Link to="/contact" className="text-2xl text-neutral-400 hover:text-white transition-all font-serif">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div className="space-y-10">
                        <h4 className="text-[10px] font-bold tracking-[0.4em] text-primary-600 uppercase">Refills</h4>
                        <ul className="space-y-6">
                            <li><Link to="/refill" className="text-2xl text-neutral-400 hover:text-white transition-all font-serif">Online Refills</Link></li>
                            <li><Link to="/find-product" className="text-2xl text-neutral-400 hover:text-white transition-all font-serif">Products</Link></li>
                            <li><Link to="/ask" className="text-2xl text-neutral-400 hover:text-white transition-all font-serif">Ask a Pharmacist</Link></li>
                            <li><Link to="/careers" className="text-2xl text-neutral-400 hover:text-white transition-all font-serif">Careers</Link></li>
                        </ul>
                    </div>

                    {/* Connect */}
                    <div className="space-y-10">
                        <h4 className="text-[10px] font-bold tracking-[0.4em] text-primary-600 uppercase">Follow Us</h4>
                        <ul className="space-y-6">
                            {settings?.facebook_url && <li><a href={settings.facebook_url} target="_blank" rel="noreferrer" className="text-2xl text-neutral-400 hover:text-white transition-all font-serif flex items-center gap-3 group">Facebook <ArrowRight className="h-4 w-4 -rotate-45 opacity-20 group-hover:opacity-100 transition-all" /></a></li>}
                            {settings?.instagram_url && <li><a href={settings.instagram_url} target="_blank" rel="noreferrer" className="text-2xl text-neutral-400 hover:text-white transition-all font-serif flex items-center gap-3 group">Instagram <ArrowRight className="h-4 w-4 -rotate-45 opacity-20 group-hover:opacity-100 transition-all" /></a></li>}
                            <li><a href={`mailto:${settings?.email || 'registry@asmpharmacy.com'}`} className="text-2xl text-neutral-400 hover:text-white transition-all font-serif flex items-center gap-3 group">Email Us <ArrowRight className="h-4 w-4 -rotate-45 opacity-20 group-hover:opacity-100 transition-all" /></a></li>
                        </ul>
                    </div>

                    {/* Hours */}
                    <div className="space-y-10">
                        <h4 className="text-[10px] font-bold tracking-[0.4em] text-primary-600 uppercase">Opening Hours</h4>
                        <ul className="space-y-6 text-neutral-400 font-serif text-xl">
                            <li className="flex justify-between border-b border-white/5 pb-4">
                                <span>Mon - Fri</span>
                                <span className="text-white font-bold">{weekdays}</span>
                            </li>
                            <li className="flex justify-between border-b border-white/5 pb-4">
                                <span>Saturday</span>
                                <span className="text-white font-bold">{sat}</span>
                            </li>
                            <li className="flex justify-between border-b border-white/5 pb-4">
                                <span>Sunday</span>
                                <span className="text-white font-bold">{sunDisplay}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Massive Brand Footer */}
                <div className="border-t border-white/5 pt-20">
                    <h1 className="text-[10vw] font-black leading-none tracking-[0.1em] text-white/5 select-none text-center lg:text-left pointer-events-none transition-all hover:text-white/[0.07] duration-[3s]">
                        ASM PHARMACY
                    </h1>
                    <div className="flex flex-col md:flex-row justify-between items-center mt-12 text-neutral-600 text-[10px] font-bold uppercase tracking-[0.4em]">
                        <p>&copy; {new Date().getFullYear()} ASM Pharmacy. All rights reserved.</p>
                        <div className="flex gap-12 mt-8 md:mt-0">
                            <Link to="/legal" className="hover:text-white transition-colors">Privacy Policy</Link>
                            <Link to="/legal" className="hover:text-white transition-colors">Legal Terms</Link>
                            <Link to="/legal" className="hover:text-white transition-colors">Data Protection</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
