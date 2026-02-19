import { Link } from "react-router-dom"
import { HealthInfoList } from "@/components/health/HealthInfoList"

export function HealthInfoPage() {
    return (
        <div className="flex flex-col bg-background text-foreground min-h-screen pt-24 pb-20">
            {/* Custom Header */}
            <div className="relative pt-12 pb-20 container mx-auto px-4 text-center">
                <div className="absolute top-0 inset-x-0 h-px bg-primary-100"></div>

                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 text-primary-900">Health Insights</h1>

                <p className="text-neutral-500 max-w-xl mx-auto text-lg leading-relaxed mb-8">
                    Expert medical articles and tips from our pharmacists. Stay informed about your well-being.
                </p>

                <div className="flex items-center justify-center gap-2 text-neutral-400 text-sm tracking-widest uppercase mb-12">
                    <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
                    <span>/</span>
                    <span className="text-primary-600">Health Info</span>
                </div>
            </div>

            <HealthInfoList />
        </div>
    )
}
