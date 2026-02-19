import { Link } from "react-router-dom"
import { ChevronRight } from "lucide-react"
import { Section } from "@/components/ui/Section"
import { cn } from "@/lib/utils"

interface PageHeroProps {
    title: string
    subtitle?: string
    breadcrumbs?: { label: string; href?: string }[]
    className?: string
    background?: "primary" | "soft" | "white"
}

export function PageHero({ title, subtitle, breadcrumbs, className, background = "soft" }: PageHeroProps) {
    return (
        <Section background={background} className={cn("py-12 md:py-16", className)}>
            <div className="max-w-4xl">
                {breadcrumbs && (
                    <nav className="flex items-center text-sm text-neutral-500 mb-4" aria-label="Breadcrumb">
                        <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
                        {breadcrumbs.map((item, index) => (
                            <div key={index} className="flex items-center">
                                <ChevronRight className="h-4 w-4 mx-2" />
                                {item.href ? (
                                    <Link to={item.href} className="hover:text-primary-600 transition-colors">{item.label}</Link>
                                ) : (
                                    <span className="text-neutral-900 font-medium">{item.label}</span>
                                )}
                            </div>
                        ))}
                    </nav>
                )}
                <h1 className="text-3xl md:text-5xl font-bold text-neutral-main mb-4">{title}</h1>
                {subtitle && <p className="text-lg text-neutral-muted max-w-2xl">{subtitle}</p>}
            </div>
        </Section>
    )
}
