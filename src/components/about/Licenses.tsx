import { Section } from "@/components/ui/Section"

export function Licenses() {
    return (
        <Section background="soft" className="border-t border-primary-50">
            <div className="text-center mb-16">
                <span className="text-xs font-bold text-primary-600 uppercase tracking-[0.2em] mb-4 block">Certified Excellence</span>
                <h2 className="text-3xl md:text-4xl font-bold text-primary-950 font-serif mb-4">Accreditation & Quality Standards</h2>
                <p className="text-neutral-600 font-light max-w-2xl mx-auto text-lg">We are fully licensed and regulated by the relevant healthcare authorities, ensuring the highest standards of safety, authentication, and patient care.</p>
            </div>

            <div className="flex flex-wrap justify-center gap-8">
                {/* Accreditation Cards */}
                {[
                    "Pharmacy Council",
                    "FDA Certified",
                    "HPC Registered",
                    "GMP Compliant"
                ].map((license, idx) => (
                    <div
                        key={idx}
                        className="h-28 w-56 bg-white border border-primary-100 rounded-2xl flex items-center justify-center text-sm text-primary-900 font-bold uppercase tracking-widest hover:border-primary-500/30 hover:shadow-xl hover:shadow-primary-900/5 transition-all duration-500 cursor-default"
                    >
                        {license}
                    </div>
                ))}
            </div>
        </Section>
    )
}
