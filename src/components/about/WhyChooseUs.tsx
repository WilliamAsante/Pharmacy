import { CheckCircle2 } from "lucide-react"
import { Section } from "@/components/ui/Section"

const reasons = [
    {
        title: "Expert Pharmacists",
        desc: "Our team consists of highly qualified and experienced pharmacists.",
    },
    {
        title: "Personalized Care",
        desc: "We take the time to understand your unique health needs.",
    },
    {
        title: "Genuine Medications",
        desc: "We source all our products directly from manufacturers and trusted distributors.",
    },
    {
        title: "Convenient Services",
        desc: "From prescription refills to home delivery, we make healthcare accessible.",
    },
    {
        title: "Community Focused",
        desc: "We are proud to serve and support the well-being of our local community.",
    },
]

export function WhyChooseUs() {
    return (
        <Section background="soft">
            <div className="grid md:grid-cols-2 gap-12">
                <div>
                    <h2 className="text-3xl font-bold text-neutral-main mb-6">Why Choose ASM Pharmacy?</h2>
                    <p className="text-lg text-neutral-muted mb-8">
                        We strive to be more than just a pharmacy; we are your partners in health. Here is why thousands of patients trust us.
                    </p>
                    <ul className="space-y-6">
                        {reasons.map((reason, index) => (
                            <li key={index} className="flex items-start">
                                <CheckCircle2 className="h-6 w-6 text-primary-500 mr-4 shrink-0" />
                                <div>
                                    <h3 className="font-bold text-lg text-neutral-main">{reason.title}</h3>
                                    <p className="text-neutral-muted">{reason.desc}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="relative">
                    {/* Image placeholder */}
                    <div className="bg-slate-200 rounded-3xl w-full h-full min-h-[400px] flex items-center justify-center text-neutral-400 font-medium">
                        Team/Facility Image
                    </div>
                </div>
            </div>
        </Section>
    )
}
