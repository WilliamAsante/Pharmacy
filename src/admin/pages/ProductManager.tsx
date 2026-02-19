import { useState } from "react"
import { DataTable, Column } from "../components/DataTable"
import { Edit, Trash2, Plus, XCircle, Loader2, Package, Tag, Layers, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { useProducts, useSupabaseMutation } from "@/lib/dataHooks"
import { useAuth } from "../context/AuthContext"
import type { Product } from "@/lib/dataStore"

export function ProductManager() {
    const { data: products = [], refetch } = useProducts()
    const { insert, update, remove } = useSupabaseMutation('products')
    const { hasPermission } = useAuth()
    const [isEditing, setIsEditing] = useState<Product | null>(null)
    const [isDeleting, setIsDeleting] = useState<Product | null>(null)

    const [isConfirmingSave, setIsConfirmingSave] = useState(false)
    const [isSaving, setIsSaving] = useState(false)

    // Form State
    const [formData, setFormData] = useState<Partial<Product>>({})
    const [imagePreview, setImagePreview] = useState<string | null>(null)

    const openEditModal = (product: Product) => {
        setFormData(product)
        setImagePreview(product.image || null)
        setIsEditing(product)
        setIsConfirmingSave(false)
    }

    const openAddModal = () => {
        const newProduct = { name: "", category: "", price: 0, stock: true }
        setFormData(newProduct as any)
        setImagePreview(null)
        setIsEditing({ id: 0 } as Product)
        setIsConfirmingSave(false)
    }

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            const reader = new FileReader()
            reader.onloadend = () => {
                const result = reader.result as string
                setImagePreview(result)
                setFormData(prev => ({ ...prev, image: result }))
            }
            reader.readAsDataURL(file)
        }
    }

    const handleDelete = async () => {
        if (!isDeleting) return

        const { error } = await remove(isDeleting.id)
        if (error) {
            alert(`Error: ${error}`)
            return
        }

        await refetch()
        setIsDeleting(null)
    }

    const initiateSave = () => {
        if (!isEditing) return

        if (!formData.name || !formData.price) {
            return
        }

        setIsConfirmingSave(true)
    }

    const executeSave = async () => {
        if (!isEditing) return
        setIsSaving(true)

        try {
            const finalImageUrl = imagePreview
            const rawPrice = formData.price;
            let parsedPrice = 0;
            if (typeof rawPrice === 'string') {
                parsedPrice = parseFloat(rawPrice);
            } else if (typeof rawPrice === 'number') {
                parsedPrice = rawPrice;
            }

            if (isNaN(parsedPrice)) {
                parsedPrice = 0;
            }

            const productData: any = {
                name: formData.name!,
                category: formData.category!,
                price: parsedPrice,
                stock: formData.stock ?? true,
                image: finalImageUrl || null
            }

            if (isEditing.id === 0) {
                const { error } = await insert(productData)
                if (error) { throw error }
            } else {
                const { error } = await update(isEditing.id, productData)
                if (error) { throw error }
            }

            await refetch()
            setIsEditing(null)
            setIsConfirmingSave(false)
        } catch (error: any) {
            alert(`Error saving product: ${error.message || error}`)
        } finally {
            setIsSaving(false)
        }
    }

    const columns: Column<Product>[] = [
        {
            header: "Product Name",
            cell: (row) => (
                <div className="flex items-center gap-6">
                    <div className="h-16 w-16 rounded-2xl bg-secondary border border-primary-50 flex items-center justify-center overflow-hidden shrink-0 group hover:border-primary-200 transition-all shadow-sm">
                        {row.image ? (
                            <img src={row.image} alt={row.name} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        ) : (
                            <div className="text-[10px] text-primary-200 font-black uppercase tracking-widest">NO_ASSET</div>
                        )}
                    </div>
                    <div className="space-y-1">
                        <span className="font-black text-primary-950 font-serif text-lg leading-tight uppercase tracking-tight block">{row.name}</span>
                        <span className="text-[10px] text-primary-300 font-bold uppercase tracking-widest">SKU_{String(row.id).padStart(4, '0')}</span>
                    </div>
                </div>
            )
        },
        {
            header: "Category",
            cell: (row) => (
                <div className="flex items-center gap-2">
                    <Layers className="h-3.5 w-3.5 text-primary-200" />
                    <span className="text-primary-900 font-bold uppercase tracking-widest text-[10px]">{row.category}</span>
                </div>
            )
        },
        {
            header: "Price",
            cell: (row) => (
                <div className="flex items-center gap-2">
                    <Tag className="h-3.5 w-3.5 text-primary-200" />
                    <span className="font-black text-primary-950 font-serif text-lg italic">GH₵{row.price}</span>
                </div>
            )
        },
        {
            header: "Stock Status",
            cell: (row) => row.stock ? (
                <span className="inline-flex items-center px-5 py-2.5 rounded-full text-[10px] font-black bg-primary-50 text-primary-600 border border-primary-100 uppercase tracking-widest">
                    <CheckCircle2 className="h-3.5 w-3.5 mr-2" /> AVAILABLE
                </span>
            ) : (
                <span className="inline-flex items-center px-5 py-2.5 rounded-full text-[10px] font-black bg-rose-50 text-rose-600 border border-rose-100 uppercase tracking-widest">
                    <XCircle className="h-3.5 w-3.5 mr-2" /> Out of Stock
                </span>
            )
        },
        {
            header: "Actions",
            className: "text-right",
            cell: (row) => (
                <div className="flex justify-end gap-3">
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-10 w-10 p-0 rounded-xl border-primary-50 text-primary-400 hover:text-primary-950 hover:bg-white transition-all shadow-sm"
                        title="Edit Entry"
                        onClick={() => openEditModal(row)}
                    >
                        <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-10 w-10 p-0 rounded-xl border-primary-50 text-primary-400 hover:text-rose-600 hover:bg-rose-50 transition-all shadow-sm"
                        title="Purge Entry"
                        onClick={() => setIsDeleting(row)}
                    >
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
            )
        }
    ]

    return (
        <div className="space-y-16">
            <div className="flex flex-col md:flex-row justify-between items-end gap-10 border-b border-primary-50 pb-12">
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <span className="h-px w-10 bg-primary-600"></span>
                        <span className="text-primary-600 font-bold tracking-[0.4em] uppercase text-[10px]">Pharmacy Products</span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-primary-950 font-serif leading-none uppercase">
                        Product <br /> <span className="text-neutral-200 italic font-medium">Management.</span>
                    </h1>
                </div>
                {hasPermission("products", "add") && (
                    <Button
                        size="lg"
                        className="gap-3 bg-primary-950 hover:bg-primary-800 text-white font-black uppercase tracking-widest text-xs h-16 px-10 rounded-full shadow-2xl shadow-primary-900/20 active:scale-95 transition-all"
                        onClick={openAddModal}
                    >
                        <Plus className="h-5 w-5" /> Add New Product
                    </Button>
                )}
            </div>

            <DataTable
                columns={columns}
                data={products}
                title="Product Inventory"
            />

            {/* Delete Confirmation Modal - Cinematic Reveal */}
            {isDeleting && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-primary-950/20 p-6 backdrop-blur-xl animate-in fade-in duration-500">
                    <div className="bg-white border border-primary-50 rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] max-w-sm w-full p-12 animate-in zoom-in-95 duration-500 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-48 h-48 bg-rose-50 rounded-full blur-[80px] -mr-24 -mt-24 opacity-40"></div>
                        <div className="text-center relative z-10">
                            <div className="h-20 w-20 rounded-[1.5rem] bg-rose-50 flex items-center justify-center mx-auto mb-8 border border-rose-100 shadow-sm">
                                <Trash2 className="h-10 w-10 text-rose-600" />
                            </div>
                            <h3 className="text-3xl font-black text-primary-950 uppercase tracking-tighter font-serif mb-3 leading-none">Delete <span className="text-neutral-300 italic">Product?</span></h3>
                            <p className="text-primary-400 text-sm mb-10 leading-relaxed font-bold uppercase tracking-widest">
                                Confirm deletion of <br /><span className="text-primary-950">{isDeleting.name}</span> from inventory.<br /> This action is irreversible.
                            </p>
                            <div className="flex gap-4">
                                <Button variant="ghost" className="flex-1 rounded-2xl text-primary-400 font-bold uppercase tracking-widest text-[10px] h-14" onClick={() => setIsDeleting(null)}>ABORT</Button>
                                <Button className="flex-1 bg-rose-600 hover:bg-rose-700 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] h-14 shadow-xl shadow-rose-200" onClick={handleDelete}>EXECUTE_PURGE</Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit/Add Modal - Sophisticated Registry Form */}
            {isEditing && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-primary-950/20 p-6 backdrop-blur-xl animate-in fade-in duration-500">
                    <div className="bg-white border border-primary-50 rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] max-w-xl w-full p-12 animate-in zoom-in-95 duration-500 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-full blur-[100px] -mr-32 -mt-32 opacity-30"></div>

                        <div className="flex justify-between items-center mb-12 relative z-10">
                            <div className="space-y-2">
                                <span className="text-primary-600 font-bold tracking-[0.4em] uppercase text-[10px] block">Product Details</span>
                                <h2 className="text-4xl font-black text-primary-950 font-serif uppercase tracking-tighter">
                                    {isEditing.id === 0 ? "Add" : "Edit"} <span className="text-neutral-300 italic">Product.</span>
                                </h2>
                            </div>
                            <button onClick={() => setIsEditing(null)} className="h-12 w-12 rounded-2xl bg-secondary text-primary-400 hover:bg-primary-950 hover:text-white transition-all flex items-center justify-center shadow-sm">
                                <XCircle className="h-6 w-6" />
                            </button>
                        </div>

                        <div className="space-y-8 relative z-10">
                            {isConfirmingSave ? (
                                <div className="text-center py-12 animate-in fade-in zoom-in duration-700">
                                    <div className="h-24 w-24 rounded-[1.5rem] bg-primary-50 border border-primary-100 flex items-center justify-center mx-auto mb-8 shadow-sm">
                                        <Package className="h-12 w-12 text-primary-600" />
                                    </div>
                                    <h3 className="text-4xl font-black text-primary-950 mb-4 font-serif uppercase tracking-tighter">
                                        {isEditing.id === 0 ? "Add Product?" : "Save Changes?"}
                                    </h3>
                                    <div className="text-[10px] text-primary-400 mb-12 space-y-3 font-bold uppercase tracking-widest">
                                        <p>PRODUCT_NAME: <span className="text-primary-950">{formData.name}</span></p>
                                        <p>PRICE: <span className="text-primary-950">GH₵{formData.price}</span></p>
                                    </div>
                                    <div className="flex gap-4">
                                        <Button variant="ghost" className="flex-1 rounded-2xl text-primary-400 font-bold uppercase tracking-widest text-[10px] h-16" onClick={() => setIsConfirmingSave(false)}>Back to Edit</Button>
                                        <Button className="flex-1 bg-primary-950 hover:bg-primary-900 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] h-16 shadow-2xl shadow-primary-900/20" onClick={executeSave} disabled={isSaving}>
                                            {isSaving ? (
                                                <Loader2 className="h-5 w-5 animate-spin" />
                                            ) : (
                                                "Confirm"
                                            )}
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    {/* Product Imagery */}
                                    <div className="flex items-center gap-8 p-6 bg-secondary/30 rounded-[2rem] border border-primary-50 group hover:border-primary-200 transition-all">
                                        <div className="h-32 w-32 rounded-[1.2rem] bg-white border border-primary-50 flex items-center justify-center overflow-hidden shrink-0 relative shadow-sm group-hover:shadow-2xl transition-all">
                                            {imagePreview ? (
                                                <img src={imagePreview} alt="Preview" className="h-full w-full object-cover" />
                                            ) : (
                                                <Plus className="h-10 w-10 text-primary-100 group-hover:text-primary-600 transition-colors" />
                                            )}
                                            <label className="absolute inset-0 bg-transparent cursor-pointer flex items-center justify-center">
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    className="hidden"
                                                    onChange={handleImageChange}
                                                />
                                            </label>
                                        </div>
                                        <div className="flex-1 space-y-2">
                                            <label className="text-[10px] uppercase text-primary-600 font-bold tracking-[0.3em] block">Product Image</label>
                                            <p className="text-xs text-primary-400 font-bold leading-relaxed uppercase tracking-widest">Update product photo. <br /> Max size 2MB.</p>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase text-primary-600 font-bold tracking-[0.3em] block">Product Name</label>
                                        <input
                                            value={formData.name || ''}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            placeholder="e.g. Paracetamol 500mg"
                                            className="w-full bg-secondary/30 border-b-2 border-primary-50 py-4 text-2xl focus:outline-none focus:border-primary-500 transition-all placeholder:text-primary-100 text-primary-950 font-serif font-black uppercase tracking-tight"
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-10">
                                        <div className="space-y-2">
                                            <label className="text-[10px] uppercase text-primary-600 font-bold tracking-[0.3em] block">Category</label>
                                            <input
                                                value={formData.category || ''}
                                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                                placeholder="e.g. Pain Relief"
                                                className="w-full bg-secondary/30 border-b-2 border-primary-50 py-4 text-lg focus:outline-none focus:border-primary-500 transition-all placeholder:text-primary-100 text-primary-950 font-bold uppercase tracking-widest"
                                            />
                                        </div>
                                        <div className="space-y-2 text-right">
                                            <label className="text-[10px] uppercase text-primary-600 font-bold tracking-[0.3em] block text-right">Unit Price</label>
                                            <input
                                                type="number"
                                                step="0.01"
                                                min="0"
                                                value={formData.price || ''}
                                                onChange={(e) => setFormData({ ...formData, price: e.target.value as any })}
                                                placeholder="0.00"
                                                className="w-full bg-secondary/30 border-b-2 border-primary-50 py-4 text-2xl focus:outline-none focus:border-primary-500 transition-all placeholder:text-primary-100 text-primary-950 font-serif font-black text-right"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <label className="text-[10px] uppercase text-primary-600 font-bold tracking-[0.3em] block">Stock Status</label>
                                        <div className="flex gap-4">
                                            <label className="flex items-center gap-4 cursor-pointer border border-primary-50 rounded-2xl p-6 flex-1 has-[:checked]:border-primary-500 has-[:checked]:bg-primary-50 transition-all bg-white shadow-sm hover:shadow-xl">
                                                <input
                                                    type="radio"
                                                    name="stock"
                                                    className="w-5 h-5 accent-primary-600"
                                                    checked={formData.stock === true}
                                                    onChange={() => setFormData({ ...formData, stock: true })}
                                                />
                                                <span className="text-[10px] font-black text-primary-950 uppercase tracking-widest">In Stock</span>
                                            </label>
                                            <label className="flex items-center gap-4 cursor-pointer border border-primary-50 rounded-2xl p-6 flex-1 has-[:checked]:border-rose-500 has-[:checked]:bg-rose-50 transition-all bg-white shadow-sm hover:shadow-xl">
                                                <input
                                                    type="radio"
                                                    name="stock"
                                                    className="w-5 h-5 accent-rose-500"
                                                    checked={formData.stock === false}
                                                    onChange={() => setFormData({ ...formData, stock: false })}
                                                />
                                                <span className="text-[10px] font-black text-primary-950 uppercase tracking-widest">Out of Stock</span>
                                            </label>
                                        </div>
                                    </div>

                                    <div className="pt-8 border-t border-primary-50 flex gap-4">
                                        <Button
                                            className="flex-1 bg-primary-950 hover:bg-primary-900 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] h-16 shadow-2xl shadow-primary-900/20 active:scale-95 transition-all"
                                            onClick={initiateSave}
                                            disabled={!formData.name || !formData.price}
                                        >
                                            {isEditing.id === 0 ? "Add Product" : "Save Changes"}
                                        </Button>
                                        <Button variant="ghost" className="flex-1 rounded-2xl text-primary-400 font-bold uppercase tracking-widest text-[10px] h-16" onClick={() => setIsEditing(null)}>Cancel</Button>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
