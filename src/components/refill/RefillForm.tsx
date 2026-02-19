import { useState, useRef } from "react"
import { Upload, X, Loader2, CheckCircle2 } from "lucide-react"
import { insert } from "@/lib/dataStore"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { useAuth } from "@/admin/context/AuthContext"

export function RefillForm() {
    const { user } = useAuth()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    const [uploadedFile, setUploadedFile] = useState<File | null>(null)
    const [isDragging, setIsDragging] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)

    // Form refs for direct access
    const nameRef = useRef<HTMLInputElement>(null)
    const phoneRef = useRef<HTMLInputElement>(null)
    const emailRef = useRef<HTMLInputElement>(null)
    const medicationRef = useRef<HTMLInputElement>(null)
    const dosageRef = useRef<HTMLInputElement>(null)
    const quantityRef = useRef<HTMLInputElement>(null)
    const notesRef = useRef<HTMLTextAreaElement>(null)

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file && validateFile(file)) {
            setUploadedFile(file)
        }
    }

    const validateFile = (file: File): boolean => {
        const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf']
        const maxSize = 5 * 1024 * 1024 // 5MB

        if (!validTypes.includes(file.type)) {
            alert('Please upload a valid image (JPEG, PNG) or PDF file')
            return false
        }

        if (file.size > maxSize) {
            alert('File size must be less than 5MB')
            return false
        }

        return true
    }

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
        const file = e.dataTransfer.files?.[0]
        if (file && validateFile(file)) {
            setUploadedFile(file)
        }
    }

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(true)
    }

    const handleDragLeave = () => {
        setIsDragging(false)
    }

    const removeFile = () => {
        setUploadedFile(null)
        if (fileInputRef.current) {
            fileInputRef.current.value = ''
        }
    }

    const handleSubmit = async () => {
        if (!nameRef.current?.value || !phoneRef.current?.value) {
            alert("Please provide at least a name and contact number.")
            return
        }

        setIsSubmitting(true)

        try {
            await new Promise(resolve => setTimeout(resolve, 800))

            const requestData: any = {
                guest_name: nameRef.current?.value || "Anonymous",
                contact_info: `${phoneRef.current?.value || ''} | ${emailRef.current?.value || ''}`.replace(/^ \| | \| $/g, ''),
                medication_name: medicationRef.current?.value || "Not specified",
                notes: `Quantity: ${quantityRef.current?.value || '1'} | Dosage: ${dosageRef.current?.value || 'N/A'} | Notes: ${notesRef.current?.value || ''}`,
                status: "Pending",
                prescription_url: uploadedFile ? uploadedFile.name : null,
                user_id: user?.id || null,
                created_at: new Date().toISOString()
            }

            insert("refill_requests", requestData)

            setIsSubmitting(false)
            setIsSuccess(true)

            if (nameRef.current) nameRef.current.value = ""
            if (phoneRef.current) phoneRef.current.value = ""
            if (emailRef.current) emailRef.current.value = ""
            if (medicationRef.current) medicationRef.current.value = ""
            if (dosageRef.current) dosageRef.current.value = ""
            if (quantityRef.current) quantityRef.current.value = ""
            if (notesRef.current) notesRef.current.value = ""
            if (fileInputRef.current) fileInputRef.current.value = ""
            setUploadedFile(null)
            setTimeout(() => setIsSuccess(false), 5000)

        } catch (error: any) {
            console.error("Submission error:", error)
            alert(`Error: ${error.message || error}`)
            setIsSubmitting(false)
        }
    }

    if (isSuccess) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[450px] text-center animate-in fade-in zoom-in-95 duration-500 bg-primary-50/30 rounded-[3rem] p-12 border border-primary-100">
                <div className="h-24 w-24 rounded-full bg-white flex items-center justify-center text-primary-600 mb-8 shadow-xl">
                    <CheckCircle2 className="h-12 w-12" />
                </div>
                <h2 className="text-4xl font-bold text-primary-950 uppercase tracking-tighter mb-4 font-serif">Request Submitted</h2>
                <p className="text-neutral-500 text-lg max-w-sm mx-auto mb-12 font-light leading-relaxed">
                    We've received your refill request and attached clinical documentation. A pharmacist will verify your registry shortly.
                </p>
                <Button
                    className="h-16 px-12 rounded-full bg-primary-600 text-white hover:bg-primary-500 font-bold uppercase tracking-widest text-xs shadow-xl shadow-primary-200"
                    onClick={() => setIsSuccess(false)}
                >
                    Submit Another Request
                </Button>
            </div>
        )
    }

    return (
        <div className="space-y-20 animate-in slide-in-from-bottom-10 duration-1000">
            {/* Minimal Header */}
            <div className="space-y-4">
                <span className="text-primary-600 font-bold tracking-[0.3em] uppercase text-[10px] block mb-2">Refill Request</span>
                <h2 className="text-4xl font-bold text-primary-950 uppercase tracking-tighter font-serif">Clinical Refill Form</h2>
                <p className="text-xl text-neutral-400 font-light pr-12">Please provide your medicine details below.</p>
            </div>

            {/* Custom Minimal Form */}
            <div className="space-y-16">
                <div className="grid md:grid-cols-2 gap-12">
                    <div className="space-y-3 group">
                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-400">Full Legal Name</label>
                        <Input ref={nameRef} placeholder="Enter name" className="bg-transparent border-0 border-b border-neutral-100 rounded-none px-0 py-4 h-auto text-xl text-primary-950 focus:ring-0 focus:border-primary-500 transition-all placeholder:text-neutral-200 font-light" />
                    </div>
                    <div className="space-y-3 group">
                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-400">Phone Number</label>
                        <Input ref={phoneRef} placeholder="+233 XX XXX XXXX" type="tel" className="bg-transparent border-0 border-b border-neutral-100 rounded-none px-0 py-4 h-auto text-xl text-primary-950 focus:ring-0 focus:border-primary-500 transition-all placeholder:text-neutral-200 font-light" />
                    </div>
                </div>

                <div className="space-y-3 group">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-400">Email Address (Optional)</label>
                    <Input ref={emailRef} placeholder="name@vitasana.com" type="email" className="bg-transparent border-0 border-b border-neutral-100 rounded-none px-0 py-4 h-auto text-xl text-primary-950 focus:ring-0 focus:border-primary-500 transition-all placeholder:text-neutral-200 font-light" />
                </div>

                {/* File Upload Zone */}
                <div className="space-y-4 pt-4">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-400 block mb-6">Prescription Photo or PDF</label>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*,.pdf"
                        onChange={handleFileChange}
                        className="hidden"
                    />
                    {!uploadedFile ? (
                        <div
                            onClick={() => fileInputRef.current?.click()}
                            onDrop={handleDrop}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            className={`border border-dashed rounded-[2rem] p-16 md:p-24 text-center transition-all cursor-pointer group hover:bg-primary-50/50 relative overflow-hidden ${isDragging
                                ? 'border-primary-500 bg-primary-50'
                                : 'border-primary-100'
                                }`}
                        >
                            <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-primary-300 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>

                            <Upload className="h-10 w-10 text-primary-200 group-hover:text-primary-600 mx-auto mb-6 transition-colors duration-500" />
                            <p className="text-2xl font-light text-neutral-400 group-hover:text-primary-900 transition-colors font-serif">Drop prescription here or <span className="text-primary-600 font-bold border-b border-primary-200">browse</span></p>
                            <p className="text-[10px] text-primary-300 mt-4 font-bold uppercase tracking-[0.2em]">PDF, JPG, PNG // Max 5MB</p>
                        </div>
                    ) : (
                        <div className="border border-primary-200 bg-primary-50/50 p-8 md:p-12 rounded-[2.5rem] flex items-center justify-between group hover:border-primary-300 transition-all duration-500">
                            <div className="flex items-center gap-8">
                                <div className="h-16 w-16 rounded-2xl border border-primary-100 flex items-center justify-center text-primary-600 font-serif font-bold text-lg bg-white shadow-sm rotate-3 group-hover:rotate-0 transition-transform">
                                    DOC
                                </div>
                                <div className="space-y-1">
                                    <p className="text-xl font-bold text-primary-950 font-serif">{uploadedFile.name}</p>
                                    <p className="text-xs text-primary-400 font-bold uppercase tracking-widest">
                                        {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB // Valid Format
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={removeFile}
                                className="h-12 w-12 flex items-center justify-center bg-white border border-primary-50 text-neutral-400 hover:text-red-500 hover:border-red-100 transition-all rounded-full shadow-sm"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                    )}
                </div>

                <div className="space-y-12 pt-16 border-t border-primary-50">
                    <h4 className="text-2xl font-bold text-primary-950 uppercase tracking-tighter font-serif">Medicine Details</h4>

                    <div className="grid md:grid-cols-3 gap-12 md:gap-16">
                        <div className="space-y-3 md:col-span-2 group">
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-400">Medicine Name</label>
                            <Input ref={medicationRef} placeholder="Ex. Amoxicillin Clavulanate" className="bg-transparent border-0 border-b border-neutral-100 rounded-none px-0 py-4 h-auto text-xl text-primary-950 focus:ring-0 focus:border-primary-500 transition-all placeholder:text-neutral-200 font-light" />
                        </div>
                        <div className="space-y-3 group">
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-400">Dosage</label>
                            <Input ref={dosageRef} placeholder="500mg/125mg" className="bg-transparent border-0 border-b border-neutral-100 rounded-none px-0 py-4 h-auto text-xl text-primary-950 focus:ring-0 focus:border-primary-500 transition-all placeholder:text-neutral-200 font-light" />
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12">
                        <div className="space-y-3 group">
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-400">Quantity</label>
                            <Input ref={quantityRef} placeholder="30 Tablets (Full Course)" className="bg-transparent border-0 border-b border-neutral-100 rounded-none px-0 py-4 h-auto text-xl text-primary-950 focus:ring-0 focus:border-primary-500 transition-all placeholder:text-neutral-200 font-light" />
                        </div>
                        <div className="space-y-3 group">
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-400">When do you need it?</label>
                            <Input type="datetime-local" className="bg-transparent border-0 border-b border-neutral-100 rounded-none px-0 py-4 h-auto text-xl text-primary-950 focus:ring-0 focus:border-primary-500 transition-all font-light" />
                        </div>
                    </div>
                </div>

                <div className="space-y-4 group pt-8">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-400">Additional Instructions</label>
                    <textarea
                        ref={notesRef}
                        className="w-full bg-secondary/30 border border-primary-50 text-primary-950 rounded-[1.5rem] focus:border-primary-500 placeholder:text-neutral-200 p-8 min-h-[180px] focus:outline-none focus:ring-0 transition-all font-light text-xl resize-none hover:border-primary-100 shadow-inner"
                        placeholder="Detail any medication history or allergies if applicable..."
                    />
                </div>

                <div className="pt-12 pb-32">
                    <Button
                        size="lg"
                        className="w-full h-16 bg-primary-600 text-white hover:bg-primary-500 font-bold uppercase tracking-widest text-xs rounded-full transition-all hover:scale-[1.02] active:scale-[0.98] border-0 shadow-2xl shadow-primary-200 flex items-center justify-center gap-3"
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="h-5 w-5 animate-spin" /> SENDING REQUEST...
                            </>
                        ) : "Submit Request"}
                    </Button>
                    <p className="text-center text-[10px] text-primary-300 mt-8 font-bold uppercase tracking-[0.3em]">Your information is secure & confidential</p>
                </div>
            </div>
        </div>
    )
}
