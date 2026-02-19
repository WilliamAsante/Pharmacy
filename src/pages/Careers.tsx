import { PageHero } from "@/components/shared/PageHero"
import { Culture } from "@/components/careers/Culture"
import { JobList } from "@/components/careers/JobList"

export function CareersPage() {
    return (
        <div className="flex flex-col">
            <PageHero
                title="Careers"
                subtitle="Join a team that is dedicated to making a difference in people's lives."
                breadcrumbs={[{ label: "Careers" }]}
            />
            <Culture />
            <JobList />
        </div>
    )
}
