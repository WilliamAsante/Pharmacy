import { Link } from "react-router-dom"
import { ArrowRight, Calendar } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import { Section } from "@/components/ui/Section"
import { useArticles } from "@/lib/dataHooks"

export function HealthTips() {
    const { data: articles = [] } = useArticles()
    const tips = articles.filter(a => a.status === 'Published').slice(0, 3)

    return (
        <Section className="py-24 md:py-32 bg-background">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                <div className="space-y-4">
                    <span className="text-primary-600 font-bold tracking-[0.3em] uppercase text-xs block mb-4">Patient Education</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary-950 leading-tight font-serif uppercase tracking-tighter">Expert <br /> <span className="text-neutral-300 italic">Health Insights.</span> </h2>
                </div>
                <Button asChild variant="outline" className="rounded-full px-8 h-12 text-sm font-bold border-primary-100 text-primary-900 hover:bg-primary-50">
                    <Link to="/health-info">View All Articles</Link>
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {tips.map((tip, index) => (
                    <Card key={index} className="bg-white border-primary-50 shadow-sm group hover:border-primary-200 hover:shadow-2xl hover:shadow-primary-900/5 transition-all duration-700 overflow-hidden rounded-[2rem]">
                        <div className="aspect-[16/10] w-full relative overflow-hidden bg-secondary">
                            {tip.image ? (
                                <img
                                    src={tip.image}
                                    alt={tip.title}
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                                />
                            ) : (
                                <div className="absolute inset-0 flex items-center justify-center text-primary-200 bg-secondary">
                                    <span className="font-serif italic text-4xl">ASM</span>
                                </div>
                            )}
                            <div className="absolute top-6 left-6">
                                <span className="bg-white/80 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold text-primary-900 uppercase tracking-widest border border-white/50">{tip.category}</span>
                            </div>
                        </div>

                        <div className="p-8 space-y-6">
                            <div className="flex items-center text-[10px] text-neutral-400 font-bold uppercase tracking-[0.2em]">
                                <Calendar className="h-3.5 w-3.5 mr-2 text-primary-500" />
                                {tip.published_date ? new Date(tip.published_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'Recent'}
                            </div>

                            <Link to={`/health-info/${tip.slug}`}>
                                <h3 className="text-2xl font-bold text-primary-950 leading-tight hover:text-primary-600 transition-colors line-clamp-2 font-serif">
                                    {tip.title}
                                </h3>
                            </Link>

                            <p className="text-neutral-500 text-lg leading-relaxed line-clamp-2 font-light">
                                {tip.snippet}
                            </p>

                            <div className="pt-6 border-t border-primary-50">
                                <Link to={`/health-info/${tip.slug}`} className="inline-flex items-center text-sm font-bold text-primary-900 hover:text-primary-600 transition-colors group/link uppercase tracking-widest">
                                    Read Full Story <ArrowRight className="ml-2 h-4 w-4 transform group-hover/link:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </Section>
    )
}
