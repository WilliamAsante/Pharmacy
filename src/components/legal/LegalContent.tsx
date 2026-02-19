import { Section } from "@/components/ui/Section"

export function LegalContent() {
    return (
        <Section className="py-24 bg-background">
            <div className="max-w-4xl mx-auto space-y-24">
                <div id="privacy" className="space-y-10 group">
                    <div className="flex items-center gap-4">
                        <span className="h-px w-12 bg-primary-600"></span>
                        <span className="text-primary-600 font-bold tracking-[0.3em] uppercase text-[10px]">Data Governance</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary-950 font-serif leading-tight tracking-tighter uppercase">Privacy Policy</h2>
                    <div className="prose prose-xl prose-neutral max-w-none prose-p:text-neutral-500 prose-p:font-light prose-p:leading-relaxed prose-headings:font-serif prose-headings:text-primary-900 prose-headings:font-bold prose-headings:mt-12 prose-headings:mb-6">
                        <p>At ASM Pharmacy, we are committed to protecting your privacy and ensuring the security of your personal health information. We abide by strict ethical and clinical standards in handling all patient data.</p>
                        <h3>1. Information We Collect</h3>
                        <p>We collect information that you provide directly to us, such as when you create an account, request a refill, or contact us for medical support. This includes clinical history, contact details, and prescription records.</p>
                        <h3>2. How We Use Your Information</h3>
                        <p>We use your information to provide, maintain, and improve our services, including processing your prescriptions and communicating vital health updates with you.</p>
                        <h3>3. Data Security</h3>
                        <p>We implement hospital-grade technical and organizational measures to protect your personal data against unauthorized access or disclosure.</p>
                    </div>
                </div>

                <div className="h-px bg-primary-50"></div>

                <div id="terms" className="space-y-10 group">
                    <div className="flex items-center gap-4">
                        <span className="h-px w-12 bg-primary-600"></span>
                        <span className="text-primary-600 font-bold tracking-[0.3em] uppercase text-[10px]">Registry Access</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary-950 font-serif leading-tight tracking-tighter uppercase">Terms of Service</h2>
                    <div className="prose prose-xl prose-neutral max-w-none prose-p:text-neutral-500 prose-p:font-light prose-p:leading-relaxed prose-headings:font-serif prose-headings:text-primary-900 prose-headings:font-bold prose-headings:mt-12 prose-headings:mb-6">
                        <p>By accessing or using our website and services, you agree to be bound by these Terms of Service and our clinical guidelines.</p>
                        <h3>1. Use of Services</h3>
                        <p>You agree to use our services only for lawful health-related purposes and in accordance with these Terms. Misuse of prescription requests is strictly prohibited.</p>
                        <h3>2. Medical Disclaimer</h3>
                        <p>The content on this website is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult with our pharmacists or your primary physician.</p>
                        <h3>3. Limitation of Liability</h3>
                        <p>ASM Pharmacy shall not be liable for any indirect, incidental, or special damages arising out of your use of the digital services, provided clinical care standards are met.</p>
                    </div>
                </div>
            </div>
        </Section>
    )
}
