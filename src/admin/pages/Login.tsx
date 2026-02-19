import { useState, FormEvent } from "react"
import { useLocation } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { Button } from "@/components/ui/Button"
import { Lock, User, AlertCircle, Loader2, ArrowRight, ShieldCheck, Fingerprint } from "lucide-react"

// @ts-ignore
import logo from "@/assets/logo.svg"

export function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const { login } = useAuth()
    const location = useLocation()
    const from = (location.state as any)?.from?.pathname || "/asm-secure-portal"

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        setError("")
        setIsLoading(true)

        const result = await login(email, password)

        if (result.success) {
            const redirectTo = from === "/asm-secure-portal/login" ? "/asm-secure-portal" : from
            setTimeout(() => {
                window.location.href = redirectTo
            }, 500)
        } else {
            setError(result.error || "Login failed")
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen w-full flex bg-background selection:bg-primary-100">
            {/* Left Side - Visual / Brand (Cinematic Light Sanctuary) */}
            <div className="hidden lg:flex flex-1 relative overflow-hidden bg-white border-r border-primary-50">
                {/* Background Pattern/Gradient */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(var(--primary-600-rgb),0.05),transparent_50%)]"></div>
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=1979&auto=format&fit=crop')] bg-cover bg-center opacity-[0.03] grayscale"></div>

                {/* Decorative Gradients */}
                <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-primary-50 rounded-full blur-[120px] opacity-40"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-secondary rounded-full blur-[100px] opacity-60"></div>

                <div className="relative z-10 w-full h-full flex flex-col justify-between p-20">
                    <div>
                        <img src={logo} alt="ASM Pharmacy" className="h-10 w-auto" />
                    </div>

                    <div className="max-w-xl space-y-12">
                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <span className="h-px w-10 bg-primary-600"></span>
                                <span className="text-primary-600 font-bold tracking-[0.4em] uppercase text-[10px]">Secure Entrance</span>
                            </div>
                            <h1 className="text-7xl font-black tracking-tighter text-primary-950 font-serif leading-[0.9] uppercase">
                                Curating <br />
                                <span className="text-neutral-200 italic font-medium">Tomorrow's</span> <br />
                                Wellness.
                            </h1>
                        </div>
                        <p className="text-primary-400 text-lg leading-relaxed font-medium max-w-md">
                            Welcome to the ASM Authority Registry. Manage the pulse of your clinical operations with precision and elegance.
                        </p>
                    </div>

                    <div className="flex items-center gap-10">
                        <div className="text-[10px] text-primary-200 font-black uppercase tracking-[0.4em]">
                            Registry Protocol v4.0.2
                        </div>
                        <div className="text-[10px] text-primary-200 font-black uppercase tracking-[0.4em]">
                            &copy; {new Date().getFullYear()} VITASANA_CENTRAL
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Login Form (Minimalist Portal) */}
            <div className="flex-1 flex flex-col justify-center items-center p-8 lg:p-24 relative bg-white">
                <div className="w-full max-w-[420px] space-y-16 animate-in fade-in slide-in-from-bottom-12 duration-1000">

                    <div className="space-y-6 text-center lg:text-left">
                        <div className="inline-flex items-center justify-center lg:justify-start gap-3 text-primary-600 mb-2">
                            <ShieldCheck className="h-5 w-5" />
                            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Authorization Required</span>
                        </div>
                        <h2 className="text-5xl font-black text-primary-950 tracking-tighter font-serif uppercase leading-none">Access <span className="text-neutral-200 italic">Registry.</span></h2>
                        <p className="text-primary-400 text-sm font-bold uppercase tracking-widest leading-relaxed">System identification is mandatory for <br /> operational access.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-10">
                        {error && (
                            <div className="bg-rose-50 border border-rose-100 text-rose-600 p-6 rounded-2xl flex items-start gap-4 text-[10px] font-black uppercase tracking-widest animate-in fade-in slide-in-from-top-4">
                                <AlertCircle className="h-5 w-5 shrink-0" />
                                <span>{error}</span>
                            </div>
                        )}

                        <div className="space-y-10">
                            <div className="space-y-4">
                                <label className="text-[10px] uppercase text-primary-600 font-bold tracking-[0.3em] ml-1">Registry Email</label>
                                <div className="relative group">
                                    <User className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-5 text-primary-200 group-focus-within:text-primary-600 transition-colors" />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="AUTHORITY@ASM.COM"
                                        className="w-full bg-transparent border-b-2 border-primary-50 pl-10 py-4 text-xl focus:outline-none focus:border-primary-600 transition-all font-serif font-black uppercase tracking-tight text-primary-950 placeholder:text-primary-50"
                                        required
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-[10px] uppercase text-primary-600 font-bold tracking-[0.3em] ml-1">Cipher Sequence</label>
                                <div className="relative group">
                                    <Lock className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-5 text-primary-200 group-focus-within:text-primary-600 transition-colors" />
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••••••"
                                        className="w-full bg-transparent border-b-2 border-primary-50 pl-10 py-4 text-xl focus:outline-none focus:border-primary-600 transition-all font-serif font-black uppercase tracking-tight text-primary-950 placeholder:text-primary-50"
                                        required
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            className="w-full h-20 rounded-full bg-primary-950 hover:bg-primary-900 text-white font-black uppercase tracking-[0.3em] text-[10px] gap-3 shadow-2xl shadow-primary-900/40 transition-all active:scale-[0.98]"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                    AUTHENTICATING...
                                </>
                            ) : (
                                <>
                                    AUTHORIZE_ENTRY <ArrowRight className="h-4 w-4" />
                                </>
                            )}
                        </Button>
                    </form>

                    <div className="pt-12 border-t border-primary-50">
                        <div className="text-center space-y-6">
                            <div className="flex items-center justify-center gap-3 text-primary-200">
                                <Fingerprint className="h-4 w-4" />
                                <p className="text-[10px] uppercase tracking-[0.4em] font-black">Quick Authorization</p>
                            </div>
                            <div className="flex justify-center gap-4">
                                <button
                                    onClick={() => { setEmail("admin@asmpharmacy.com"); setPassword("admin123"); }}
                                    className="px-6 py-3 rounded-2xl bg-secondary text-primary-400 text-[10px] font-black uppercase tracking-widest hover:bg-primary-950 hover:text-white transition-all border border-primary-50 shadow-sm"
                                >
                                    ADMIN_LEVEL
                                </button>
                                <button
                                    onClick={() => { setEmail("staff@asmpharmacy.com"); setPassword("staff123"); }}
                                    className="px-6 py-3 rounded-2xl bg-secondary text-primary-400 text-[10px] font-black uppercase tracking-widest hover:bg-primary-950 hover:text-white transition-all border border-primary-50 shadow-sm"
                                >
                                    OPS_LEVEL
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
