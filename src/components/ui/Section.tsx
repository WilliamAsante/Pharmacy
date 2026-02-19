import * as React from "react"
import { cn } from "@/lib/utils"

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    container?: boolean
    background?: "white" | "soft" | "primary"
}

const Section = React.forwardRef<HTMLElement, SectionProps>(
    ({ className, container = true, background = "white", children, ...props }, ref) => {
        const bgColors = {
            white: "bg-background",
            soft: "bg-secondary/50",
            primary: "bg-primary-50",
        }

        return (
            <section
                ref={ref}
                className={cn("py-16 md:py-24", bgColors[background], className)}
                {...props}
            >
                {container ? (
                    <div className="container mx-auto px-4">{children}</div>
                ) : (
                    children
                )}
            </section>
        )
    }
)
Section.displayName = "Section"

export { Section }
