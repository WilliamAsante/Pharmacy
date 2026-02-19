import { PageHero } from "@/components/shared/PageHero"
import { LocationDetail } from "@/components/location/LocationDetail"

export function LocationPage() {
    return (
        <div className="flex flex-col">
            <PageHero
                title="Find Us"
                subtitle="Conveniently located to serve you better."
                breadcrumbs={[{ label: "Location" }]}
            />
            <LocationDetail />
        </div>
    )
}
