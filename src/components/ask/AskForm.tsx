import { useState, useRef } from "react"
import { Send, CheckCircle2, Loader2, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { insert } from "@/lib/dataStore"

export function AskForm() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    const nameRef = useRef<HTMLInputElement>(null)
    const emailRef = useRef<HTMLInputElement>(null)
    const questionRef = useRef<HTMLTextAreaElement>(null)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!nameRef.current?.value || !questionRef.current?.value) return

        setIsSubmitting(true)

        // Simulate API
        await new Promise(resolve => setTimeout(resolve, 1000))

        const question = {
            guest_name: nameRef.current?.value || "Anonymous",
            guest_email: emailRef.current?.value || null,
            question: questionRef.current?.value || "",
            status: "New" as const,
            created_at: new Date().toISOString()
        }

        try {
            insert("pharmacist_queries", question)
            setIsSuccess(true)
            if (questionRef.current) questionRef.current.value = ""
            if (nameRef.current) nameRef.current.value = ""
            if (emailRef.current) emailRef.current.value = ""
        } catch (err) {
            console.error(err)
        } finally {
            setIsSubmitting(false)
        }
    }

    if (isSuccess) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center py-16 animate-in fade-in zoom-in-95 duration-500">
                <div className="h-24 w-24 rounded-full bg-primary-50 border border-primary-100 flex items-center justify-center text-primary-600 mb-8 shadow-xl">
                    <CheckCircle2 className="h-12 w-12" />
                </div>
                <h3 className="text-3xl font-bold text-primary-950 mb-4 font-serif uppercase tracking-tight">Inquiry Received</h3>
                <p className="text-neutral-500 mb-10 max-w-sm mx-auto font-light leading-relaxed">
                    A clinical expert will review your medical query and respond via your registered secure email channel within 2-4 clinical hours.
                </p>
                <Button
                    variant="outline"
                    onClick={() => setIsSuccess(false)}
                    className="rounded-full border-primary-100 text-primary-900 hover:bg-primary-600 hover:text-white transition-all px-10 h-14 uppercase font-bold tracking-widest text-xs"
                >
                    Submit Another Inquiry
                </Button>
            </div>
        )
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-12 animate-in slide-in-from-bottom-5 duration-1000">
            <div className="space-y-6">
                <div className="flex items-center gap-3 p-6 bg-red-50/50 border border-red-100 rounded-[2rem] shadow-sm">
                    <AlertCircle className="h-6 w-6 text-red-500 shrink-0" />
                    <p className="text-[10px] text-red-800/80 leading-relaxed font-bold uppercase tracking-widest">
                        <strong className="text-red-700 block mb-1">Critical: Not for Emergencies</strong>
                        If you are experiencing severe symptoms, please dial emergency services immediately.
                    </p>
                </div>
            </div>

            <div className="space-y-12">
                <div className="grid md:grid-cols-2 gap-10">
                    <div className="space-y-3 group">
                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-400">Your Identity</label>
                        <Input
                            ref={nameRef}
                            required
                            placeholder="John Doe"
                            className="bg-transparent border-0 border-b border-neutral-100 rounded-none px-0 py-4 text-xl text-primary-950 focus:ring-0 focus:border-primary-500 transition-all placeholder:text-neutral-200 font-light"
                        />
                    </div>
                    <div className="space-y-3 group">
                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-400">Clinical Destination (Email)</label>
                        <Input
                            ref={emailRef}
                            required
                            type="email"
                            placeholder="To receive your advice"
                            className="bg-transparent border-0 border-b border-neutral-100 rounded-none px-0 py-4 text-xl text-primary-950 focus:ring-0 focus:border-primary-500 transition-all placeholder:text-neutral-200 font-light"
                        />
                    </div>
                </div>

                <div className="space-y-3 group pt-4">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-400">Medical Query Content</label>
                    <textarea
                        ref={questionRef}
                        required
                        className="w-full bg-secondary/30 border border-primary-50 rounded-[1.5rem] p-8 text-primary-950 placeholder:text-neutral-200 focus:outline-none focus:border-primary-500 transition-all text-xl font-light leading-relaxed min-h-[200px] shadow-inner"
                        placeholder="Please describe your clinical inquiry or symptoms in detail..."
                    />
                </div>
            </div>

            <div className="space-y-6 pt-6 text-center">
                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-16 rounded-full bg-primary-600 text-white hover:bg-primary-500 font-bold uppercase tracking-widest text-xs transition-all hover:scale-[1.02] shadow-2xl shadow-primary-200 flex items-center justify-center gap-3"
                >
                    {isSubmitting ? <><Loader2 className="h-5 w-5 animate-spin" /> DISPATCHING CLINICAL INQUIRY...</> : <><Send className="h-5 w-5 mr-1" /> Send to Pharmacist</>}
                </Button>

                <p className="text-[10px] text-primary-300 font-bold uppercase tracking-[0.3em]">
                    Confidential Clinical Communication Gateway
                </p>
            </div>
        </form>
    )
}
