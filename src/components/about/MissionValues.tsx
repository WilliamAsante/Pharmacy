import { Heart, Shield, Users } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Section } from "@/components/ui/Section"

const values = [
    {
        icon: Heart,
        title: "Compassion",
        desc: "We treat every patient with kindness, empathy, and respect.",
    },
    {
        icon: Shield,
        title: "Integrity",
        desc: "We adhere to the highest ethical standards in all our practices.",
    },
    {
        icon: Users,
        title: "Community",
        desc: "We are dedicated to improving the health and well-being of our neighbors.",
    },
]

export function MissionValues() {
    return (
        <Section background="soft">
            <div className="text-center max-w-3xl mx-auto mb-12">
                <h2 className="text-3xl font-bold text-neutral-main mb-4">Our Mission & Values</h2>
                <p className="text-lg text-neutral-muted">
                    Our mission is to empower our community to live healthier lives through expert advice, quality medication, and compassionate care.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {values.map((value, index) => (
                    <Card key={index} className="text-center border-none shadow-md">
                        <CardHeader className="flex flex-col items-center pt-8">
                            <div className="h-16 w-16 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 mb-4">
                                <value.icon className="h-8 w-8" />
                            </div>
                            <CardTitle className="text-xl">{value.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-neutral-muted">{value.desc}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </Section>
    )
}
