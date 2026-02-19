import { ProductList } from "@/components/products/ProductList"
import { Link } from "react-router-dom"

export function FindProductPage() {
    return (
        <div className="flex flex-col bg-background min-h-screen">
            <div className="relative pt-32 pb-20 container mx-auto px-6">
                <div className="absolute top-0 inset-x-0 h-px bg-primary-100/50"></div>
                <div className="max-w-4xl">
                    <span className="text-primary-600 font-bold tracking-[0.3em] uppercase text-xs mb-8 block">Product Catalog</span>
                    <h1 className="text-6xl md:text-9xl font-black text-primary-950 font-serif leading-none tracking-tighter uppercase mb-10">
                        Product <br /> <span className="text-neutral-300 italic font-medium">Catalog.</span>
                    </h1>
                    <p className="text-2xl text-neutral-400 font-light max-w-2xl leading-relaxed mb-12">
                        Browse our selection of medicines and wellness products. Quality guaranteed for your health.
                    </p>
                    <div className="flex items-center gap-4 text-neutral-300 text-[10px] font-bold uppercase tracking-[0.3em]">
                        <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
                        <span className="italic">/</span>
                        <span className="text-primary-800">Our Products</span>
                    </div>
                </div>
            </div>

            <ProductList />
        </div>
    )
}
