import { Hero } from "@/components/home/Hero"
import { QuickServices } from "@/components/home/QuickServices"
import { AboutSnapshot } from "@/components/home/AboutSnapshot"
import { FeaturedServices } from "@/components/home/FeaturedServices"
import { HealthTips } from "@/components/home/HealthTips"
import { TestimonialsPreview } from "@/components/home/TestimonialsPreview"
import { ContactPreview } from "@/components/home/ContactPreview"

export function HomePage() {
    return (
        <div className="flex flex-col bg-background text-foreground selection:bg-primary-100 selection:text-primary-900">
            <Hero />

            <div className="bg-secondary/50 border-t border-primary-100">
                <QuickServices />
            </div>

            <div className="bg-background">
                <AboutSnapshot />
            </div>

            <div className="bg-secondary/30 border-y border-primary-50">
                <FeaturedServices />
            </div>

            <div className="bg-background">
                <TestimonialsPreview />
            </div>

            <div className="bg-secondary/50 border-t border-primary-100">
                <HealthTips />
            </div>

            <div className="bg-background">
                <ContactPreview />
            </div>
        </div>
    )
}
