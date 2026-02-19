import { Section } from "@/components/ui/Section"

export function OurStory() {
    return (
        <Section>
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="order-last md:order-first">
                    {/* Placeholder for Story Image */}
                    <div className="bg-slate-100 rounded-3xl w-full aspect-[4/3] flex items-center justify-center text-neutral-400 font-medium">
                        Story Image
                    </div>
                </div>
                <div>
                    <h2 className="text-3xl font-bold text-neutral-main mb-6">Our Story</h2>
                    <div className="space-y-4 text-neutral-muted text-lg leading-relaxed">
                        <p>
                            Founded in 2010, ASM Pharmacy began with a simple mission: to provide accessible, high-quality pharmaceutical care to our local community. What started as a small corner dispensary has grown into a trusted healthcare partner for thousands of families.
                        </p>
                        <p>
                            Dr. William Asante, our founder, believed that a pharmacy should be a place where patients feel heard and cared for. This philosophy drives everything we do, from the way we counsel patients to the services we offer.
                        </p>
                    </div>
                </div>
            </div>
        </Section>
    )
}
