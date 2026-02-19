import { useState } from "react"
import { Plus, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

const faqs = [
    {
        q: "How long does a digital refill take to process?",
        a: "Typically, digital refills are processed within 2 clinical hours. You will receive a secure notification once your medication registry is updated and ready for fulfillment."
    },
    {
        q: "Are clinical consultations confidential?",
        a: "Absolutely. All clinical inquiries and consultations are held under strict medical confidentiality guidelines and stored in a secure, encrypted clinical database."
    },
    {
        q: "Can I request a generic pharmaceutical alternative?",
        a: "Yes, our pharmacists can advise on bio-equivalent generic options that meet the same clinical standards as brand-name medications, often at a reduced cost."
    },
    {
        q: "What documentation is required for specialized care?",
        a: "A valid, original clinical prescription script is required for all regulated medications. These can be uploaded directly through our secure Digital Registry."
    },
    {
        q: "Is emergency delivery available within Mpraeso?",
        a: "We offer expedited secure delivery for essential healthcare assets within our immediate clinical zone. Please specify priority in your request notes."
    },
]

export function FAQ() {
    return (
        <div className="space-y-4">
            {faqs.map((faq, index) => (
                <FAQItem key={index} question={faq.q} answer={faq.a} />
            ))}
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
                <span className="text-xl md:text-2xl font-bold text-primary-950 group-hover:text-primary-600 transition-colors pr-10 font-serif leading-tight">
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
                isOpen ? 'max-h-96 opacity-100 pb-10' : 'max-h-0 opacity-0'
            )}>
                <p className="text-neutral-500 leading-relaxed text-lg pr-12 font-light">
                    {answer}
                </p>
            </div>
        </div>
    )
}
