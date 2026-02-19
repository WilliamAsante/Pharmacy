import { useState, useEffect } from "react"
import { Button } from "@/components/ui/Button"
import { Save, CheckCircle2, Loader2, AlertCircle, Shield, Clock, Globe } from "lucide-react"
import { useSiteSettings } from "@/lib/dataHooks"
import { updateSingleton } from "@/lib/dataStore"
import { cn } from "@/lib/utils"

export function Settings() {
    const { data: settings, isLoading: isLoadingSettings, refetch } = useSiteSettings()

    // Form State
    const [isSaving, setIsSaving] = useState(false)
    const [showConfirmation, setShowConfirmation] = useState(false)
    const [showSuccess, setShowSuccess] = useState(false)
    const [authError, setAuthError] = useState<string | null>(null)
    const [authSuccess, setAuthSuccess] = useState(false)

    const [form, setForm] = useState({
        companyName: "",
        email: "",
        phone: "",
        whatsapp: "",

        weekdaysStart: "8:00 AM",
        weekdaysEnd: "9:00 PM",

        saturdayStart: "9:00 AM",
        saturdayEnd: "6:00 PM",

        sundayStart: "10:00 AM",
        sundayEnd: "4:00 PM",
        sundayClosed: true,

        facebook: "",
        instagram: "",
        twitter: "",

        newUsername: "", // Actually email for Supabase Auth
        newPassword: "",
        newRole: "staff",

        // New Staff Profile Fields
        staffName: "",
        staffJobRole: "Pharmacy Assistant",
        staffCredentials: ""
    })

    const timeOptions = [
        "6:00 AM", "6:30 AM", "7:00 AM", "7:30 AM", "8:00 AM", "8:30 AM",
        "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
        "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
        "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
        "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM",
        "9:00 PM", "9:30 PM", "10:00 PM", "10:30 PM", "11:00 PM"
    ]

    const parseHours = (str: string | null) => {
        if (!str || str === 'Closed') return { start: "9:00 AM", end: "5:00 PM", closed: true }
        const parts = str.split(' - ')
        if (parts.length === 2) return { start: parts[0], end: parts[1], closed: false }
        return { start: "9:00 AM", end: "5:00 PM", closed: false }
    }

    // Load initial data
    useEffect(() => {
        if (settings) {
            const wd = parseHours(settings.weekdays_hours)
            const sat = parseHours((settings as any).saturday_hours || "9:00 AM - 6:00 PM") // Default/Fallback
            const sun = parseHours((settings as any).sunday_hours || "Closed")

            setForm(prev => ({
                ...prev,
                companyName: settings.company_name || "",
                email: settings.email || "",
                phone: settings.phone || "",
                whatsapp: settings.whatsapp || "",

                weekdaysStart: wd.start,
                weekdaysEnd: wd.end,

                saturdayStart: sat.start,
                saturdayEnd: sat.end,

                sundayStart: sun.start,
                sundayEnd: sun.end,
                sundayClosed: sun.closed || ((settings as any).sunday_hours === 'Closed'),

                facebook: settings.facebook_url || "",
                instagram: settings.instagram_url || "",
                twitter: settings.twitter_url || ""
            }))
        }
    }, [settings])

    const handleChange = (field: string, value: string) => {
        setForm(prev => ({ ...prev, [field]: value }))
        setShowSuccess(false)
    }

    const handleCreateAccount = async () => {
        if (!form.newUsername || !form.newPassword) return
        setAuthError(null)
        setAuthSuccess(false)

        if (!form.newUsername.includes('@')) {
            setAuthError("Please enter a valid email address (must contain '@')")
            return
        }

        try {
            // In local mode, we simulate account creation
            await new Promise(resolve => setTimeout(resolve, 500))

            // Create staff profile in local store if name provided
            if (form.staffName) {
                const { insert } = await import("@/lib/dataStore")
                insert("staff", {
                    name: form.staffName,
                    role: form.staffJobRole,
                    credentials: form.staffCredentials || '',
                    display_order: 99,
                })
            }

            setAuthSuccess(true)
            setForm(prev => ({
                ...prev,
                newUsername: "", newPassword: "", newRole: "staff",
                staffName: "", staffJobRole: "Pharmacy Assistant", staffCredentials: ""
            }))
            setTimeout(() => setAuthSuccess(false), 3000)

        } catch (err: any) {
            setAuthError(err.message)
        }
    }

    const initiateSave = () => {
        setShowConfirmation(true)
    }

    const executeSave = async () => {
        setIsSaving(true)

        // Use updateSingleton to save to localStorage
        updateSingleton("site_settings", {
            company_name: form.companyName,
            email: form.email,
            phone: form.phone,
            whatsapp: form.whatsapp,
            weekdays_hours: `${form.weekdaysStart} - ${form.weekdaysEnd}`,
            saturday_hours: `${form.saturdayStart} - ${form.saturdayEnd}`,
            sunday_hours: form.sundayClosed ? "Closed" : `${form.sundayStart} - ${form.sundayEnd}`,
            weekends_hours: `${form.saturdayStart} - ${form.saturdayEnd}`,
            facebook_url: form.facebook || null,
            instagram_url: form.instagram || null,
            twitter_url: form.twitter || null
        })

        setIsSaving(false)
        setShowConfirmation(false)

        await refetch()
        setShowSuccess(true)
        setTimeout(() => setShowSuccess(false), 3000)
    }

    if (isLoadingSettings) {
        return <div className="flex justify-center p-32 text-primary-200 font-black uppercase tracking-[0.4em] text-[10px] animate-pulse">Loading Settings...</div>
    }

    const RegistrySection = ({ title, description, children }: { title: string, description: string, children: React.ReactNode }) => (
        <div className="rounded-[2.5rem] border border-primary-50 bg-white/50 backdrop-blur-sm p-12 space-y-10 relative overflow-hidden shadow-2xl shadow-primary-900/5">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-full blur-[100px] -mr-32 -mt-32 opacity-20 pointer-events-none"></div>
            <div className="space-y-2 relative z-10">
                <h3 className="text-3xl font-black text-primary-950 font-serif uppercase tracking-tighter leading-none">{title}</h3>
                <p className="text-[10px] text-primary-400 font-bold uppercase tracking-widest leading-relaxed">{description}</p>
            </div>
            <div className="relative z-10">
                {children}
            </div>
        </div>
    )

    const RegistryLabel = ({ label }: { label: string }) => (
        <label className="text-[10px] uppercase text-primary-600 font-bold tracking-[0.3em] block mb-3">{label}</label>
    )

    const RegistryInput = ({ value, onChange, placeholder, type = "text" }: { value: string, onChange: (val: string) => void, placeholder?: string, type?: string }) => (
        <input
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full bg-secondary/30 border-b-2 border-primary-50 py-4 text-xl focus:outline-none focus:border-primary-500 transition-all font-serif font-bold uppercase tracking-tight text-primary-950 placeholder:text-primary-100"
        />
    )

    return (
        <div className="space-y-16 max-w-5xl relative pb-32">
            <div className="flex flex-col md:flex-row justify-between items-end gap-10 border-b border-primary-50 pb-12">
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <span className="h-px w-10 bg-primary-600"></span>
                        <span className="text-primary-600 font-bold tracking-[0.4em] uppercase text-[10px]">System Settings</span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-primary-950 font-serif leading-none uppercase">
                        Site <br /> <span className="text-neutral-200 italic font-medium">Settings.</span>
                    </h1>
                </div>
            </div>

            <div className="space-y-12">
                <RegistrySection title="Company Info" description="Basic information for the VitaSana website.">
                    <div className="grid md:grid-cols-2 gap-12">
                        <div className="space-y-2">
                            <RegistryLabel label="Company Name" />
                            <RegistryInput
                                value={form.companyName}
                                onChange={(val) => handleChange('companyName', val)}
                                placeholder="e.g. VitaSana Pharmacy"
                            />
                        </div>
                        <div className="space-y-2">
                            <RegistryLabel label="Secure Protocol Mail" />
                            <RegistryInput
                                value={form.email}
                                onChange={(val) => handleChange('email', val)}
                                placeholder="OPS@VITASANA.COM"
                            />
                        </div>
                        <div className="space-y-2">
                            <RegistryLabel label="Phone Number" />
                            <RegistryInput
                                value={form.phone}
                                onChange={(val) => handleChange('phone', val)}
                                placeholder="+233 XXX XXX XXX"
                            />
                        </div>
                        <div className="space-y-2">
                            <RegistryLabel label="Registry Direct (WhatsApp)" />
                            <RegistryInput
                                value={form.whatsapp}
                                onChange={(val) => handleChange('whatsapp', val)}
                                placeholder="+233 XXX XXX XXX"
                            />
                        </div>
                    </div>
                </RegistrySection>

                <RegistrySection title="Opening Hours" description="Set the opening and closing times for each day.">
                    <div className="grid md:grid-cols-3 gap-10">
                        {/* Weekdays */}
                        <div className="space-y-8 p-8 bg-secondary/30 rounded-[2rem] border border-primary-50 group hover:border-primary-200 transition-all">
                            <div className="flex items-center gap-4">
                                <Clock className="h-5 w-5 text-primary-600" />
                                <h4 className="font-serif font-black text-xl text-primary-950 uppercase tracking-tight">Weekdays</h4>
                            </div>
                            <div className="space-y-6">
                                <div className="space-y-3">
                                    <RegistryLabel label="Inception" />
                                    <select
                                        className="w-full bg-white/50 border-b-2 border-primary-50 py-3 px-4 rounded-xl text-sm font-black uppercase tracking-widest text-primary-950 focus:outline-none focus:border-primary-600 appearance-none cursor-pointer"
                                        value={form.weekdaysStart}
                                        onChange={(e) => handleChange('weekdaysStart', e.target.value)}
                                    >
                                        {timeOptions.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-3">
                                    <RegistryLabel label="Suspension" />
                                    <select
                                        className="w-full bg-white/50 border-b-2 border-primary-50 py-3 px-4 rounded-xl text-sm font-black uppercase tracking-widest text-primary-950 focus:outline-none focus:border-primary-600 appearance-none cursor-pointer"
                                        value={form.weekdaysEnd}
                                        onChange={(e) => handleChange('weekdaysEnd', e.target.value)}
                                    >
                                        {timeOptions.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Saturday */}
                        <div className="space-y-8 p-8 bg-secondary/30 rounded-[2rem] border border-primary-50 group hover:border-primary-200 transition-all">
                            <div className="flex items-center gap-4">
                                <Clock className="h-5 w-5 text-primary-600" />
                                <h4 className="font-serif font-black text-xl text-primary-950 uppercase tracking-tight">Saturdays</h4>
                            </div>
                            <div className="space-y-6">
                                <div className="space-y-3">
                                    <RegistryLabel label="Inception" />
                                    <select
                                        className="w-full bg-white/50 border-b-2 border-primary-50 py-3 px-4 rounded-xl text-sm font-black uppercase tracking-widest text-primary-950 focus:outline-none focus:border-primary-600 appearance-none cursor-pointer"
                                        value={form.saturdayStart}
                                        onChange={(e) => handleChange('saturdayStart', e.target.value)}
                                    >
                                        {timeOptions.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-3">
                                    <RegistryLabel label="Suspension" />
                                    <select
                                        className="w-full bg-white/50 border-b-2 border-primary-50 py-3 px-4 rounded-xl text-sm font-black uppercase tracking-widest text-primary-950 focus:outline-none focus:border-primary-600 appearance-none cursor-pointer"
                                        value={form.saturdayEnd}
                                        onChange={(e) => handleChange('saturdayEnd', e.target.value)}
                                    >
                                        {timeOptions.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Sunday */}
                        <div className="space-y-8 p-8 bg-secondary/30 rounded-[2rem] border border-primary-50 group hover:border-primary-200 transition-all">
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-4">
                                    <Clock className="h-5 w-5 text-primary-600" />
                                    <h4 className="font-serif font-black text-xl text-primary-950 uppercase tracking-tight">Sundays</h4>
                                </div>
                                <label className="flex items-center gap-3 cursor-pointer group/toggle">
                                    <input
                                        type="checkbox"
                                        checked={form.sundayClosed}
                                        onChange={(e) => setForm(prev => ({ ...prev, sundayClosed: e.target.checked }))}
                                        className="h-5 w-5 rounded-lg border-primary-100 text-primary-600 focus:ring-primary-600 cursor-pointer"
                                    />
                                    <span className="text-[10px] font-black text-primary-400 group-hover/toggle:text-primary-950 uppercase tracking-widest">Closed</span>
                                </label>
                            </div>

                            <div className={cn("space-y-6 transition-all duration-700", form.sundayClosed ? 'opacity-20 pointer-events-none grayscale' : 'opacity-100')}>
                                <div className="space-y-3">
                                    <RegistryLabel label="Opens At" />
                                    <select
                                        className="w-full bg-white/50 border-b-2 border-primary-50 py-3 px-4 rounded-xl text-sm font-black uppercase tracking-widest text-primary-950 focus:outline-none focus:border-primary-600 appearance-none cursor-pointer"
                                        value={form.sundayStart}
                                        onChange={(e) => handleChange('sundayStart', e.target.value)}
                                    >
                                        {timeOptions.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-3">
                                    <RegistryLabel label="Suspension" />
                                    <select
                                        className="w-full bg-white/50 border-b-2 border-primary-50 py-3 px-4 rounded-xl text-sm font-black uppercase tracking-widest text-primary-950 focus:outline-none focus:border-primary-600 appearance-none cursor-pointer"
                                        value={form.sundayEnd}
                                        onChange={(e) => handleChange('sundayEnd', e.target.value)}
                                    >
                                        {timeOptions.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                </RegistrySection>

                <RegistrySection title="Social Media" description="Link your social media accounts for public display.">
                    <div className="space-y-8">
                        <div className="space-y-2">
                            <RegistryLabel label="Facebook" />
                            <RegistryInput
                                placeholder="https://facebook.com/vitasana"
                                value={form.facebook}
                                onChange={(val) => handleChange('facebook', val)}
                            />
                        </div>
                        <div className="space-y-2">
                            <RegistryLabel label="Instagram" />
                            <RegistryInput
                                placeholder="https://instagram.com/vitasana"
                                value={form.instagram}
                                onChange={(val) => handleChange('instagram', val)}
                            />
                        </div>
                        <div className="space-y-2">
                            <RegistryLabel label="Twitter / X" />
                            <RegistryInput
                                placeholder="https://x.com/vitasana"
                                value={form.twitter}
                                onChange={(val) => handleChange('twitter', val)}
                            />
                        </div>
                    </div>
                </RegistrySection>

                <RegistrySection title="Staff Accounts" description="Add new accounts for clinical or admin staff.">
                    <div className="grid md:grid-cols-2 gap-16">
                        {/* Auth Info */}
                        <div className="space-y-10">
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 rounded-xl bg-primary-950 flex items-center justify-center">
                                    <Shield className="h-5 w-5 text-white" />
                                </div>
                                <h3 className="font-serif font-black text-2xl text-primary-950 uppercase tracking-tight">Login <span className="text-neutral-300 italic">Details.</span></h3>
                            </div>

                            {authError && (
                                <div className="bg-rose-50 border border-rose-100 text-rose-600 p-6 rounded-2xl text-[10px] font-black flex items-center gap-4 uppercase tracking-widest animate-in slide-in-from-top-4">
                                    <AlertCircle className="h-5 w-5" /> {authError}
                                </div>
                            )}

                            {authSuccess && (
                                <div className="bg-primary-50 border border-primary-100 text-primary-600 p-6 rounded-2xl text-[10px] font-black flex items-center gap-4 uppercase tracking-widest animate-in slide-in-from-top-4">
                                    <CheckCircle2 className="h-5 w-5" /> Account Created
                                </div>
                            )}

                            <div className="space-y-8">
                                <div className="space-y-2">
                                    <RegistryLabel label="Email Address" />
                                    <RegistryInput
                                        value={form.newUsername}
                                        onChange={(val) => handleChange('newUsername', val)}
                                        placeholder="email@example.com"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <RegistryLabel label="Cipher (Password)" />
                                    <RegistryInput
                                        type="password"
                                        value={form.newPassword}
                                        onChange={(val) => handleChange('newPassword', val)}
                                        placeholder="••••••••••••"
                                    />
                                </div>
                                <div className="space-y-6">
                                    <RegistryLabel label="Access Level" />
                                    <div className="flex gap-4">
                                        <button
                                            onClick={() => handleChange('newRole', 'admin')}
                                            className={cn(
                                                "flex-1 p-6 rounded-2xl border transition-all shadow-sm text-left flex flex-col gap-2",
                                                form.newRole === 'admin' ? "border-primary-500 bg-primary-50 ring-4 ring-primary-500/5" : "border-primary-50 bg-white hover:shadow-xl"
                                            )}
                                        >
                                            <span className="text-[10px] font-black uppercase tracking-widest text-primary-950">Administrator</span>
                                            <span className="text-[10px] text-primary-300 font-bold uppercase tracking-wider">Full Access</span>
                                        </button>
                                        <button
                                            onClick={() => handleChange('newRole', 'staff')}
                                            className={cn(
                                                "flex-1 p-6 rounded-2xl border transition-all shadow-sm text-left flex flex-col gap-2",
                                                form.newRole === 'staff' ? "border-primary-500 bg-primary-50 ring-4 ring-primary-500/5" : "border-primary-50 bg-white hover:shadow-xl"
                                            )}
                                        >
                                            <span className="text-[10px] font-black uppercase tracking-widest text-primary-950">Operational</span>
                                            <span className="text-[10px] text-primary-300 font-bold uppercase tracking-wider">RESTRICTED_SYNC</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Public Info */}
                        <div className="space-y-10">
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 rounded-xl bg-primary-50 flex items-center justify-center">
                                    <Globe className="h-5 w-5 text-primary-600" />
                                </div>
                                <h3 className="font-serif font-black text-2xl text-primary-950 uppercase tracking-tight">Staff <span className="text-neutral-300 italic">Profile.</span></h3>
                            </div>

                            <div className="space-y-8">
                                <div className="space-y-2">
                                    <RegistryLabel label="Full Name" />
                                    <RegistryInput
                                        value={form.staffName}
                                        onChange={(val) => handleChange('staffName', val)}
                                        placeholder="E.G. DR. ASANTE"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <RegistryLabel label="Job Role" />
                                    <select
                                        className="w-full bg-secondary/30 border-b-2 border-primary-50 py-4 text-lg font-bold uppercase tracking-widest text-primary-950 focus:outline-none focus:border-primary-600 appearance-none cursor-pointer"
                                        value={form.staffJobRole}
                                        onChange={(e) => handleChange('staffJobRole', e.target.value)}
                                    >
                                        <option value="Head Pharmacist">Head Pharmacist</option>
                                        <option value="Senior Pharmacist">Senior Pharmacist</option>
                                        <option value="Pharmacy Assistant">Pharmacy Assistant</option>
                                        <option value="Administrator">Administrator</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <RegistryLabel label="Qualifications" />
                                    <RegistryInput
                                        value={form.staffCredentials}
                                        onChange={(val) => handleChange('staffCredentials', val)}
                                        placeholder="E.G. PHARMD"
                                    />
                                </div>

                                <div className="pt-8">
                                    <Button
                                        onClick={handleCreateAccount}
                                        disabled={!form.newUsername || !form.newPassword || !form.staffName}
                                        className="w-full h-20 bg-primary-950 hover:bg-primary-900 text-white rounded-[2rem] font-black uppercase tracking-[0.3em] text-xs shadow-2xl shadow-primary-900/30 active:scale-95 transition-all"
                                    >
                                        Create Staff Account
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </RegistrySection>
            </div>

            {/* Persistent Control Bar */}
            <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[80] w-full max-w-2xl px-6">
                <div className="bg-primary-950/80 backdrop-blur-2xl border border-white/10 p-4 rounded-[2rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] flex items-center justify-between gap-6 transition-all animate-in slide-in-from-bottom-10 duration-1000">
                    <div className="pl-6 space-y-0.5">
                        <span className="text-[10px] text-primary-200 font-black uppercase tracking-[0.4em] block">Settings Status</span>
                        {showSuccess ? (
                            <span className="text-primary-400 font-bold uppercase text-[10px] tracking-widest flex items-center gap-2">
                                <CheckCircle2 className="h-3 w-3" /> Saved Successfully
                            </span>
                        ) : (
                            <span className="text-white/40 font-bold uppercase text-[10px] tracking-widest">Unsaved Changes</span>
                        )}
                    </div>
                    <Button
                        className="gap-3 h-16 px-10 bg-white hover:bg-primary-50 text-primary-950 font-black uppercase tracking-[0.2em] text-xs rounded-2xl active:scale-95 transition-all shadow-xl"
                        onClick={initiateSave}
                        disabled={isSaving}
                    >
                        {isSaving ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />} Save Settings
                    </Button>
                </div>
            </div>

            {/* Confirmation Overlay - Cinematic Purge Reveal */}
            {showConfirmation && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-primary-950/20 p-6 backdrop-blur-xl animate-in fade-in duration-500">
                    <div className="bg-white border border-primary-50 rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] max-w-sm w-full p-12 animate-in zoom-in-95 duration-500 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-48 h-48 bg-primary-50 rounded-full blur-[80px] -mr-24 -mt-24 opacity-40"></div>
                        <div className="text-center relative z-10">
                            <div className="h-20 w-20 rounded-[1.5rem] bg-secondary flex items-center justify-center mx-auto mb-8 border border-primary-50 shadow-sm relative overflow-hidden">
                                {isSaving ? (
                                    <Loader2 className="h-10 w-10 text-primary-600 animate-spin" />
                                ) : (
                                    <Save className="h-10 w-10 text-primary-600" />
                                )}
                            </div>
                            <h3 className="text-3xl font-black text-primary-950 uppercase tracking-tighter font-serif mb-3 leading-none">Save <span className="text-neutral-300 italic">Settings?</span></h3>
                            <p className="text-primary-400 text-sm mb-10 leading-relaxed font-bold uppercase tracking-widest">
                                Commit global parameter <br /> updates to active registry. <br /> These changes are global.
                            </p>
                            <div className="flex gap-4">
                                <Button variant="ghost" className="flex-1 rounded-2xl text-primary-400 font-bold uppercase tracking-widest text-[10px] h-14" onClick={() => setShowConfirmation(false)} disabled={isSaving}>Cancel</Button>
                                <Button
                                    className="flex-1 bg-primary-950 hover:bg-primary-900 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] h-14 shadow-2xl shadow-primary-900/20"
                                    onClick={executeSave}
                                    disabled={isSaving}
                                >
                                    {isSaving ? "Saving..." : "Confirm Save"}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
