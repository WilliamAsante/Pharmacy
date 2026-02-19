import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import { ArrowLeft, Calendar, User, Share2, Clock } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Section } from "@/components/ui/Section"
import { getAll, type Article } from "@/lib/dataStore"

export function ArticlePage() {
    const { slug } = useParams<{ slug: string }>()
    const [article, setArticle] = useState<Article | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        if (!slug) return
        const articles = getAll<Article>("articles")
        const found = articles.find(a => a.slug === slug)
        setArticle(found || null)
        setIsLoading(false)
    }, [slug])

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh] bg-background">
                <div className="text-center">
                    <div className="animate-spin h-10 w-10 border-2 border-primary-500 border-t-transparent rounded-full mx-auto mb-6"></div>
                    <p className="text-neutral-400 font-mono text-xs uppercase tracking-widest">Retrieving Health Insights...</p>
                </div>
            </div>
        )
    }

    if (!article) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8 bg-background">
                <div className="text-center">
                    <h2 className="text-5xl font-bold text-primary-950 font-serif mb-4 uppercase tracking-tighter">Article Not Found</h2>
                    <p className="text-neutral-500 font-light">The requested medical insight has been archived or removed.</p>
                </div>
                <Button asChild className="rounded-full bg-primary-600 hover:bg-primary-500 px-10 h-14">
                    <Link to="/health-info" className="flex items-center gap-2 font-bold uppercase tracking-widest text-xs">
                        Back to Articles
                    </Link>
                </Button>
            </div>
        )
    }

    return (
        <div className="flex flex-col bg-background min-h-screen">
            {/* Minimalist Header Area */}
            <div className="pt-32 pb-16 container mx-auto px-6">
                <div className="max-w-4xl">
                    <div className="flex items-center gap-4 mb-8">
                        <Link to="/health-info" className="group flex items-center gap-2 text-[10px] font-bold text-primary-400 uppercase tracking-[0.3em] hover:text-primary-600 transition-colors">
                            <ArrowLeft className="h-4 w-4 transform group-hover:-translate-x-1 transition-transform" /> Health Insights
                        </Link>
                        <span className="text-primary-100 italic">/</span>
                        <span className="text-[10px] font-bold text-primary-600 uppercase tracking-[0.3em]">{article.category}</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-black text-primary-950 font-serif leading-none tracking-tighter uppercase mb-10">
                        {article.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-10 text-neutral-400 text-[10px] font-bold uppercase tracking-[0.2em] border-y border-primary-50 py-6">
                        <span className="flex items-center gap-3">
                            <User className="h-4 w-4 text-primary-500" /> By {article.author}
                        </span>
                        <span className="flex items-center gap-3">
                            <Calendar className="h-4 w-4 text-primary-500" /> {new Date(article.published_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </span>
                        <span className="flex items-center gap-3">
                            <Clock className="h-4 w-4 text-primary-500" /> 5 Min Read
                        </span>
                    </div>
                </div>
            </div>

            {/* Featured Image - Premium Aspect */}
            <div className="w-full h-[50vh] md:h-[70vh] relative mb-20">
                <div className="absolute inset-0 bg-primary-900 overflow-hidden">
                    {article.image ? (
                        <img
                            src={article.image}
                            alt={article.title}
                            className="w-full h-full object-cover opacity-80 mix-blend-multiply transition-transform duration-[2s] hover:scale-105"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-secondary">
                            <span className="text-8xl font-serif italic text-primary-100">ASM</span>
                        </div>
                    )}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none h-1/4 bottom-0 top-auto"></div>
            </div>

            <Section className="py-0 pb-32">
                <div className="max-w-4xl mx-auto">
                    <div className="prose prose-2xl prose-neutral max-w-none prose-p:text-neutral-500 prose-p:font-light prose-p:leading-relaxed prose-headings:font-serif prose-headings:text-primary-950 prose-headings:font-bold prose-headings:tracking-tighter prose-strong:text-primary-900 prose-blockquote:border-primary-500 prose-blockquote:bg-primary-50/30 prose-blockquote:p-10 prose-blockquote:rounded-[2rem] prose-blockquote:not-italic prose-blockquote:text-2xl prose-blockquote:text-primary-950 font-sans">
                        {article.content?.split('\n').map((paragraph, idx) => {
                            if (!paragraph.trim()) return null;
                            return (
                                <p key={idx} className="mb-10 text-xl md:text-2xl">
                                    {paragraph}
                                </p>
                            )
                        })}
                    </div>

                    <div className="mt-20 pt-12 border-t border-primary-100 flex flex-col md:flex-row justify-between items-center gap-10">
                        <div className="space-y-2">
                            <p className="text-[10px] font-bold text-primary-400 uppercase tracking-widest">Article Impact</p>
                            <p className="text-2xl font-bold text-primary-950 font-serif lowercase italic">Spread Awareness.</p>
                        </div>
                        <div className="flex gap-4">
                            <Button size="lg" className="rounded-full bg-primary-600 text-white hover:bg-primary-500 px-10 h-16 shadow-xl shadow-primary-200" onClick={() => {
                                navigator.share({
                                    title: article.title,
                                    url: window.location.href
                                }).catch(() => { })
                            }}>
                                <Share2 className="h-5 w-5 mr-3" /> Share This Story
                            </Button>
                        </div>
                    </div>
                </div>
            </Section>
        </div>
    )
}
