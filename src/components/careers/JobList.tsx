import { MapPin, Clock, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Card, CardContent } from "@/components/ui/Card"
import { Section } from "@/components/ui/Section"

const jobs = [
    {
        title: "Clinical Pharmacist",
        location: "Mpraeso, HQ",
        type: "Full-Time",
        desc: "Lead our pharmacy team and provide high-level patient counseling and chronic disease management.",
    },
    {
        title: "Pharmaceutical Technician",
        location: "Mpraeso, Branch 1",
        type: "Full-Time",
        desc: "Support our pharmacists in medication preparation and maintaining high quality medicine standards.",
    },
    {
        title: "Patient Relations Lead",
        location: "Mpraeso, HQ",
        type: "Part-Time",
        desc: "Liaise between patients and pharmacists, ensuring a seamless and caring health experience.",
    },
]

export function JobList() {
    return (
        <Section className="py-24">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 border-b border-primary-50 pb-12">
                    <div className="space-y-4">
                        <span className="text-primary-600 font-bold tracking-[0.3em] uppercase text-xs block mb-4">Open Positions</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-primary-950 font-serif leading-none tracking-tighter">Your Career In <br /><span className="text-neutral-300 italic font-medium">Care.</span></h2>
                    </div>
                    <p className="text-neutral-500 max-w-sm text-right font-light text-lg">Help us redefine what community healthcare looks like in Ghana.</p>
                </div>

                <div className="space-y-6">
                    {jobs.map((job, index) => (
                        <Card key={index} className="bg-white border-primary-50 shadow-sm hover:border-primary-200 hover:shadow-2xl hover:shadow-primary-900/5 transition-all duration-700 cursor-pointer group rounded-[2rem] overflow-hidden">
                            <CardContent className="p-10 md:p-14 flex flex-col md:flex-row md:items-center justify-between gap-10">
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <h3 className="text-3xl font-bold text-primary-950 group-hover:text-primary-600 transition-colors font-serif leading-tight">{job.title}</h3>
                                        <div className="flex flex-wrap gap-6 text-[10px] font-bold uppercase tracking-widest text-primary-400">
                                            <span className="flex items-center gap-2 px-3 py-1.5 bg-secondary/50 rounded-full border border-primary-50"><MapPin className="h-3.5 w-3.5" /> {job.location}</span>
                                            <span className="flex items-center gap-2 px-3 py-1.5 bg-secondary/50 rounded-full border border-primary-50"><Clock className="h-3.5 w-3.5" /> {job.type}</span>
                                        </div>
                                    </div>
                                    <p className="text-neutral-500 text-lg font-light leading-relaxed max-w-2xl">{job.desc}</p>
                                </div>
                                <Button className="rounded-full h-16 px-10 bg-primary-600 text-white hover:bg-primary-500 font-bold uppercase tracking-widest text-sm shadow-xl shadow-primary-200 transition-all hover:scale-105 shrink-0" asChild>
                                    <a href="#">Apply Online <ArrowRight className="ml-3 h-5 w-5" /></a>
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </Section>
    )
}
