import { useState } from "react"
import { Search, ArrowUpRight } from "lucide-react"
import { Input } from "@/components/ui/Input"
import { Section } from "@/components/ui/Section"
import { cn } from "@/lib/utils"
import { useProducts } from "@/lib/dataHooks"
import { Link } from "react-router-dom"

const categories = ["All", "Vitamins", "First Aid", "Skincare", "Baby Care", "Cold & Flu"]

export function ProductList() {
    const { data: products = [], isLoading } = useProducts()
    const [activeCategory, setActiveCategory] = useState("All")
    const [searchQuery, setSearchQuery] = useState("")

    const filteredProducts = products.filter(product => {
        const matchesFilter = activeCategory === "All" || product.category === activeCategory
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
        return matchesFilter && matchesSearch
    })

    return (
        <Section className="py-0 pb-32 bg-background">
            <div className="max-w-7xl mx-auto space-y-20">
                {/* Search & Filters */}
                <div className="flex flex-col md:flex-row gap-12 items-end justify-between border-b border-primary-50 pb-16">
                    <div className="relative group w-full md:w-2/3">
                        <span className="text-primary-600 font-bold tracking-[0.3em] uppercase text-[10px] block mb-4">Live Discovery</span>
                        <div className="relative">
                            <Search className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-8 text-primary-200 group-focus-within:text-primary-600 transition-colors" />
                            <Input
                                placeholder="Describe what you need..."
                                className="pl-14 py-8 text-3xl border-0 border-b border-neutral-100 bg-transparent text-primary-950 placeholder:text-neutral-200 focus:border-primary-500 focus:ring-0 rounded-none transition-all font-light font-serif"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="flex flex-wrap justify-end gap-3 w-full md:w-1/3">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={cn(
                                    "px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-500 border",
                                    activeCategory === cat
                                        ? "bg-primary-600 text-white border-primary-600 shadow-xl shadow-primary-200 scale-105"
                                        : "bg-white text-primary-400 border-primary-50 hover:border-primary-200 hover:text-primary-800"
                                )}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Masonry-like Grid */}
                {isLoading ? (
                    <div className="text-center py-40">
                        <div className="animate-spin h-12 w-12 border-2 border-primary-500 border-t-transparent rounded-full mx-auto mb-8"></div>
                        <p className="text-primary-200 font-bold uppercase tracking-[0.4em] text-[10px]">Synchronizing Catalog...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-24 gap-x-12">
                        {filteredProducts.length > 0 ? (
                            filteredProducts.map((product) => (
                                <div key={product.id} className="group cursor-pointer">
                                    <div className="aspect-[4/5] bg-secondary mb-8 relative overflow-hidden rounded-[2.5rem] shadow-sm hover:shadow-2xl hover:shadow-primary-900/10 transition-all duration-700 border border-primary-50 group-hover:border-primary-100">
                                        {product.image ? (
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90 group-hover:opacity-100 mix-blend-multiply"
                                            />
                                        ) : (
                                            <div className="absolute inset-0 flex items-center justify-center text-primary-200 font-serif italic text-4xl bg-secondary">
                                                {product.name.slice(0, 1).toUpperCase()}
                                            </div>
                                        )}

                                        {/* Status Tag */}
                                        <div className="absolute top-6 left-6">
                                            {product.stock ? (
                                                <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-primary-600 bg-white/90 backdrop-blur-xl px-4 py-2 rounded-full border border-primary-100 shadow-sm">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse"></span>
                                                    In Registry
                                                </span>
                                            ) : (
                                                <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-red-400 bg-white/90 backdrop-blur-xl px-4 py-2 rounded-full border border-red-50 shadow-sm">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
                                                    Allocated
                                                </span>
                                            )}
                                        </div>

                                        {/* Hover Overlay Button */}
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-700 bg-primary-950/20 backdrop-blur-[4px]">
                                            <Link to="/contact" className="bg-white text-primary-950 px-10 h-16 rounded-full flex items-center justify-center text-[10px] font-bold uppercase tracking-[0.3em] hover:scale-105 active:scale-95 transition-all shadow-2xl">
                                                Secure Inquiry
                                            </Link>
                                        </div>
                                    </div>

                                    <div className="space-y-3 px-2">
                                        <p className="text-[10px] text-primary-400 font-bold uppercase tracking-[0.3em]">{product.category}</p>
                                        <h3 className="text-2xl font-bold text-primary-950 group-hover:text-primary-600 transition-colors leading-[1.1] font-serif uppercase tracking-tighter">
                                            {product.name}
                                        </h3>
                                        <div className="pt-2 flex items-center text-primary-300 text-[10px] font-bold uppercase tracking-widest group-hover:text-primary-700 transition-all">
                                            Clinical Brief <ArrowUpRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full py-40 text-center bg-secondary/30 rounded-[3rem] border border-primary-50">
                                <p className="text-primary-200 text-3xl font-light font-serif px-12 italic">No pharmaceutical assets match "{searchQuery}" in our current registry.</p>
                                <button onClick={() => { setSearchQuery(''); setActiveCategory('All') }} className="text-primary-600 font-bold mt-12 hover:underline uppercase tracking-[0.4em] text-[10px] border-b border-primary-200 pb-1">Reset Secure Filters</button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </Section>
    )
}
