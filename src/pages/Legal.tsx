import { PageHero } from "@/components/shared/PageHero"
import { LegalContent } from "@/components/legal/LegalContent"

export function LegalPage() {
    return (
        <div className="flex flex-col">
            <PageHero
                title="Legal Information"
                subtitle="Transparency and trust are at the core of our operations."
                breadcrumbs={[{ label: "Legal" }]}
            />
            <LegalContent />
        </div>
    )
}
