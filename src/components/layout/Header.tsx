import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { Menu, X, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"
import { useAuth } from "@/admin/context/AuthContext"
// @ts-ignore
import logo from "@/assets/logo.svg"

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const location = useLocation()
    const { isAuthenticated } = useAuth()

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const navItems = [
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: "Refills", path: "/refill" },
        { name: "Products", path: "/find-product" },
    ]

    const secondaryNav = [
        { name: "About", path: "/about" },
        { name: "Contact", path: "/contact" },
    ]

    if (isAuthenticated) {
        navItems.push({ name: "Admin", path: "/asm-secure-portal" })
    }

    const isActive = (path: string) => {
        if (path === "/" && location.pathname !== "/") return false
        return location.pathname.startsWith(path)
    }

    return (
        <>
            {/* Desktop Header */}
            <header className={cn(
                "hidden lg:flex fixed top-0 left-0 right-0 z-50 items-center justify-center transition-all duration-700",
                isScrolled ? "pt-4" : "pt-10"
            )}>
                <div className={cn(
                    "flex items-center justify-between transition-all duration-700 bg-white/80 backdrop-blur-3xl border border-white/40 shadow-2xl text-foreground",
                    isScrolled
                        ? "w-[90%] max-w-7xl rounded-full px-10 h-20"
                        : "w-[95%] max-w-[1500px] rounded-[3rem] px-14 h-24 bg-transparent border-transparent shadow-none"
                )}>
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-5 group shrink-0">
                        <div className="bg-primary-600 p-2.5 rounded-2xl shadow-2xl shadow-primary-200 group-hover:rotate-12 transition-transform duration-500">
                            <img src={logo} alt="ASM" className="h-8 w-8 object-contain" />
                        </div>
                        <span className="font-black text-2xl tracking-tighter uppercase font-serif group-hover:text-primary-600 transition-colors">
                            ASM
                        </span>
                    </Link>

                    {/* Nav */}
                    <nav className="flex items-center gap-2 bg-secondary/30 rounded-full p-1.5 border border-primary-50/50 backdrop-blur-md shadow-inner">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={cn(
                                    "px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-500",
                                    isActive(item.path)
                                        ? "bg-primary-600 text-white shadow-xl shadow-primary-200"
                                        : "text-neutral-400 hover:text-primary-950 hover:bg-white"
                                )}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center gap-8 shrink-0">
                        {secondaryNav.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className="text-[10px] font-bold text-neutral-400 hover:text-primary-600 transition-all uppercase tracking-widest hidden xl:block border-b border-transparent hover:border-primary-200 pb-1"
                            >
                                {item.name}
                            </Link>
                        ))}

                        <Button asChild className="rounded-full bg-primary-950 hover:bg-primary-800 text-white border-0 h-14 px-10 text-[10px] font-bold uppercase tracking-[0.3em] shadow-2xl transition-all hover:scale-105 active:scale-95">
                            <Link to="/ask">
                                Talk to Expert <ArrowRight className="ml-3 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </header>

            {/* Mobile Header */}
            <header className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-2xl border-b border-primary-50 h-20 flex items-center justify-between px-6 shadow-sm">
                <Link to="/" className="flex items-center gap-4">
                    <div className="bg-primary-600 p-2 rounded-xl shadow-lg">
                        <img src={logo} alt="ASM" className="h-8 w-8 object-contain" />
                    </div>
                    <span className="font-black text-xl text-primary-950 font-serif uppercase tracking-tighter">ASM</span>
                </Link>

                <button
                    className="h-12 w-12 flex items-center justify-center text-primary-950 bg-secondary/50 rounded-2xl hover:bg-primary-50 transition-all"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </header>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden fixed inset-0 z-40 bg-background flex flex-col pt-32 px-8 pb-12 animate-in fade-in slide-in-from-top-10 duration-500 selection:bg-primary-100">
                    <nav className="flex flex-col space-y-8">
                        {[...navItems, ...secondaryNav].map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={cn(
                                    "text-5xl font-black tracking-tighter transition-all font-serif uppercase leading-none",
                                    isActive(item.path)
                                        ? "text-primary-600 translate-x-4"
                                        : "text-neutral-200 hover:text-primary-950"
                                )}
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>

                    <div className="mt-auto space-y-6">
                        <span className="text-[10px] font-bold text-primary-300 uppercase tracking-[0.4em] block border-b border-primary-50 pb-4">Quick Links</span>
                        <Button className="w-full h-20 rounded-3xl bg-primary-950 text-white text-xl font-bold font-serif uppercase tracking-tight shadow-2xl" asChild>
                            <Link to="/ask" onClick={() => setIsMobileMenuOpen(false)}>
                                Talk to Expert
                            </Link>
                        </Button>
                        <div className="grid grid-cols-2 gap-6">
                            <Button variant="outline" className="h-14 border-primary-100 text-primary-950 rounded-2xl font-bold uppercase tracking-widest text-[10px]" asChild>
                                <a href="tel:0243508690">Call Us</a>
                            </Button>
                            <Button variant="outline" className="h-14 border-primary-100 text-primary-950 rounded-2xl font-bold uppercase tracking-widest text-[10px]" asChild>
                                <a href="https://wa.me/233243508690">WhatsApp</a>
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
