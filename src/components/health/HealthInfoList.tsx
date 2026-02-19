import { useState } from "react"
import { Search, ArrowRight, Tag, Calendar } from "lucide-react"
import { Input } from "@/components/ui/Input"
import { Card } from "@/components/ui/Card"
import { Section } from "@/components/ui/Section"
import { cn } from "@/lib/utils"
import { useArticles } from "@/lib/dataHooks"

const filters = ["All", "Diabetes", "Hypertension", "Malaria", "Asthma", "Wellness"]

export function HealthInfoList() {
    const { data: articles = [] } = useArticles()
    const [activeFilter, setActiveFilter] = useState("All")
    const [searchQuery, setSearchQuery] = useState("")

    // Filter only published articles for public view
    const publicArticles = articles.filter(a => a.status === "Published")

    const filteredArticles = publicArticles.filter(article => {
        const matchesFilter = activeFilter === "All" || article.category === activeFilter
        const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            article.snippet.toLowerCase().includes(searchQuery.toLowerCase())
        return matchesFilter && matchesSearch
    })

    return (
        <Section className="py-0 pb-20 bg-background">
            <div className="max-w-4xl mx-auto mb-20 space-y-12">
                {/* Search */}
                <div className="relative group">
                    <div className="absolute inset-0 bg-primary-200/50 blur-xl rounded-2xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-neutral-400 group-focus-within:text-primary-600 transition-colors" />
                        <Input
                            placeholder="Type to search health topics..."
                            className="pl-16 py-8 text-xl rounded-2xl bg-white border-secondary text-foreground placeholder:text-neutral-400 focus:border-primary-200 focus:ring-0 transition-all font-light shadow-sm hover:shadow-md"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-4">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={cn(
                                "px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border",
                                activeFilter === filter
                                    ? "bg-primary-600 text-white border-primary-600 shadow-md shadow-primary-200"
                                    : "bg-white text-neutral-500 border-secondary hover:border-primary-200 hover:text-primary-700 hover:shadow-sm"
                            )}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            {/* Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredArticles.length > 0 ? (
                    filteredArticles.map((article) => (
                        <Card key={article.id} className="bg-white border-secondary overflow-hidden group cursor-pointer hover:shadow-xl hover:shadow-primary-900/5 transition-all duration-500">
                            <div className="aspect-[16/10] relative overflow-hidden bg-primary-50">
                                {article.image ? (
                                    <img
                                        src={article.image}
                                        alt={article.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                                    />
                                ) : (
                                    <div className="absolute inset-0 flex items-center justify-center text-primary-200 font-medium bg-primary-50">
                                        <Tag className="h-12 w-12 opacity-20" />
                                    </div>
                                )}
                                <div className="absolute top-4 left-4">
                                    <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-primary-700 uppercase tracking-wider flex items-center border border-primary-100 shadow-sm">
                                        <Tag className="h-3 w-3 mr-2" /> {article.category}
                                    </span>
                                </div>
                            </div>

                            <div className="p-8 space-y-4">
                                <div className="flex justify-between items-center text-xs text-neutral-400 uppercase tracking-widest font-medium">
                                    <span className="flex items-center"><Calendar className="h-3 w-3 mr-2 text-primary-300" /> {new Date(article.published_date).toLocaleDateString()}</span>
                                    {/* <span>{article.author}</span> */}
                                </div>

                                <h3 className="text-2xl font-bold text-primary-900 leading-tight group-hover:text-primary-600 transition-colors line-clamp-2">
                                    {article.title}
                                </h3>

                                <p className="text-neutral-500 text-base leading-relaxed line-clamp-3 font-light">
                                    {article.snippet}
                                </p>

                                <div className="pt-6 mt-4 border-t border-secondary flex items-center text-sm font-bold text-primary-600 group-hover:gap-2 transition-all">
                                    Read Article <ArrowRight className="ml-2 h-4 w-4 text-primary-400" />
                                </div>
                            </div>
                        </Card>
                    ))
                ) : (
                    <div className="col-span-full py-20 text-center">
                        <div className="inline-flex h-16 w-16 rounded-full bg-primary-50 items-center justify-center mb-4">
                            <Search className="h-6 w-6 text-primary-300" />
                        </div>
                        <p className="text-neutral-400 text-lg">No articles found matching your criteria.</p>
                        <button onClick={() => { setSearchQuery(''); setActiveFilter('All') }} className="text-primary-600 font-bold mt-4 hover:underline">Clear Filters</button>
                    </div>
                )}
            </div>
        </Section>
    )
}
