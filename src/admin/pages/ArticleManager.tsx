import { useState } from "react"
import { DataTable, Column } from "../components/DataTable"
import { Edit, Trash2, Plus, FileText, CheckCircle2, XCircle, User, Calendar, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { useArticles, useSupabaseMutation } from "@/lib/dataHooks"
import { useAuth } from "../context/AuthContext"
import type { Article } from "@/lib/dataStore"
import { cn } from "@/lib/utils"

export function ArticleManager() {
    const { data: articles = [], refetch } = useArticles()
    const { insert, update, remove } = useSupabaseMutation('articles')
    const { hasPermission } = useAuth()

    // State
    const [isEditing, setIsEditing] = useState<Article | null>(null) // If null -> not editing. If { id: 0 } -> adding new.
    const [isDeleting, setIsDeleting] = useState<Article | null>(null)
    const [isConfirmingSave, setIsConfirmingSave] = useState(false)

    // Form Data
    const [formData, setFormData] = useState<Partial<Article>>({})

    // Config
    const STATUS_OPTIONS = ["Draft", "Published"]
    const CATEGORY_OPTIONS = ["Diabetes", "Hypertension", "Malaria", "Asthma", "Wellness", "General"]

    // Helpers
    const openAddModal = () => {
        const newArticle: any = {
            id: 0,
            title: "",
            category: "General",
            published_date: new Date().toISOString().split('T')[0],
            status: "Draft",
            snippet: "",
            author: "Dr. William Asante",
            content: "",
            slug: ""
        }
        setFormData(newArticle)
        setIsEditing(newArticle)
        setIsConfirmingSave(false)
    }

    const openEditModal = (article: Article) => {
        setFormData(article)
        setIsEditing(article)
        setIsConfirmingSave(false)
    }

    const initiateSave = () => {
        if (!isEditing) return
        if (!formData.title || !formData.snippet) return

        setIsConfirmingSave(true)
    }

    const executeSave = async () => {
        if (!isEditing) return

        // Generate slug from title
        const slug = formData.title?.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') || ''

        const articleData: any = {
            title: formData.title!,
            slug: slug,
            category: formData.category!,
            author: formData.author!,
            snippet: formData.snippet!,
            content: formData.content || null,
            image: formData.image || null,
            status: formData.status!,
            published_date: formData.published_date || new Date().toISOString().split('T')[0]
        }

        if (isEditing.id === 0) {
            const { error } = await insert(articleData)
            if (error) {
                alert(`Error: ${error}`)
                return
            }
        } else {
            const { error } = await update(isEditing.id, articleData)
            if (error) {
                alert(`Error: ${error}`)
                return
            }
        }

        await refetch()
        setIsEditing(null)
        setIsConfirmingSave(false)
    }

    const executeDelete = async () => {
        if (!isDeleting) return

        const { error } = await remove(isDeleting.id)
        if (error) {
            alert(`Error: ${error}`)
            return
        }

        await refetch()
        setIsDeleting(null)
    }

    const columns: Column<Article>[] = [
        {
            header: "Article Title",
            cell: (row) => (
                <div className="flex items-center gap-6">
                    <div className="h-16 w-16 rounded-2xl bg-secondary border border-primary-50 flex items-center justify-center overflow-hidden shrink-0 group hover:border-primary-200 transition-all shadow-sm">
                        {row.image ? (
                            <img src={row.image} alt={row.title} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        ) : (
                            <FileText className="h-8 w-8 text-primary-200" />
                        )}
                    </div>
                    <div className="space-y-1">
                        <span className="font-black text-primary-950 font-serif text-lg leading-tight uppercase tracking-tight block">{row.title}</span>
                        <div className="flex items-center gap-2">
                            <User className="h-3 w-3 text-primary-200" />
                            <span className="text-[10px] text-primary-300 font-bold uppercase tracking-widest">{row.author}</span>
                        </div>
                    </div>
                </div>
            )
        },
        {
            header: "Category",
            cell: (row) => (
                <div className="flex items-center gap-2">
                    <BookOpen className="h-3.5 w-3.5 text-primary-200" />
                    <span className="text-primary-900 font-bold uppercase tracking-widest text-[10px]">{row.category}</span>
                </div>
            )
        },
        {
            header: "Published Date",
            cell: (row) => (
                <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-primary-200" />
                    <span className="text-primary-400 font-bold uppercase tracking-widest text-[10px]">
                        {row.published_date ? new Date(row.published_date).toLocaleDateString() : 'TBD'}
                    </span>
                </div>
            )
        },
        {
            header: "Status",
            cell: (row) => (
                <div className={cn(
                    "inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all",
                    row.status === "Published"
                        ? "bg-primary-50 border-primary-100 text-primary-600 shadow-xl shadow-primary-500/5"
                        : "bg-secondary border-primary-50 text-primary-300"
                )}>
                    {row.status === "Published" ? "Published" : "Draft"}
                </div>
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
                        title="Edit Article"
                        onClick={() => openEditModal(row)}
                    >
                        <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-10 w-10 p-0 rounded-xl border-primary-50 text-primary-400 hover:text-rose-600 hover:bg-rose-50 transition-all shadow-sm"
                        title="Purge Article"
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
                        <span className="text-primary-600 font-bold tracking-[0.4em] uppercase text-[10px]">Blog & News</span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-primary-950 font-serif leading-none uppercase">
                        Article <br /> <span className="text-neutral-200 italic font-medium">Management.</span>
                    </h1>
                </div>
                {hasPermission("articles", "add") && (
                    <Button
                        size="lg"
                        className="gap-3 bg-primary-950 hover:bg-primary-800 text-white font-black uppercase tracking-widest text-xs h-16 px-10 rounded-full shadow-2xl shadow-primary-900/20 active:scale-95 transition-all"
                        onClick={openAddModal}
                    >
                        <Plus className="h-5 w-5" /> Add New Article
                    </Button>
                )}
            </div>

            <DataTable
                columns={columns}
                data={articles}
                title="All Articles"
            />

            {/* Delete Confirmation Modal - Cinematic Purge Reveal */}
            {isDeleting && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-primary-950/20 p-6 backdrop-blur-xl animate-in fade-in duration-500">
                    <div className="bg-white border border-primary-50 rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] max-w-sm w-full p-12 animate-in zoom-in-95 duration-500 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-48 h-48 bg-rose-50 rounded-full blur-[80px] -mr-24 -mt-24 opacity-40"></div>
                        <div className="text-center relative z-10">
                            <div className="h-20 w-20 rounded-[1.5rem] bg-rose-50 flex items-center justify-center mx-auto mb-8 border border-rose-100 shadow-sm">
                                <Trash2 className="h-10 w-10 text-rose-600" />
                            </div>
                            <h3 className="text-3xl font-black text-primary-950 uppercase tracking-tighter font-serif mb-3 leading-none">Delete <span className="text-neutral-300 italic">Article?</span></h3>
                            <p className="text-primary-400 text-sm mb-10 leading-relaxed font-bold uppercase tracking-widest">
                                Remove <span className="text-primary-950">{isDeleting.title}</span> from <br /> the blog registry.<br /> This action is irreversible.
                            </p>
                            <div className="flex gap-4">
                                <Button variant="ghost" className="flex-1 rounded-2xl text-primary-400 font-bold uppercase tracking-widest text-[10px] h-14" onClick={() => setIsDeleting(null)}>ABORT</Button>
                                <Button className="flex-1 bg-rose-600 hover:bg-rose-700 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] h-14 shadow-xl shadow-rose-200" onClick={executeDelete}>EXECUTE_PURGE</Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Add/Edit Modal - Sophisticated Registry Form */}
            {isEditing && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-primary-950/20 p-6 backdrop-blur-xl animate-in fade-in duration-500">
                    <div className="bg-white border border-primary-50 rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] max-w-4xl w-full p-12 animate-in zoom-in-95 duration-500 relative overflow-y-auto max-h-[90vh]">
                        <div className="absolute top-0 right-0 w-80 h-80 bg-primary-50 rounded-full blur-[120px] -mr-40 -mt-40 opacity-30 pointer-events-none"></div>

                        <div className="flex justify-between items-center mb-12 relative z-10">
                            <div className="space-y-2">
                                <span className="text-primary-600 font-bold tracking-[0.4em] uppercase text-[10px] block">Article Settings</span>
                                <h2 className="text-4xl font-black text-primary-950 font-serif uppercase tracking-tighter leading-none">
                                    {isEditing.id === 0 ? "Add" : "Edit"} <span className="text-neutral-300 italic">Article.</span>
                                </h2>
                            </div>
                            <button onClick={() => setIsEditing(null)} className="h-12 w-12 rounded-2xl bg-secondary text-primary-400 hover:bg-primary-950 hover:text-white transition-all flex items-center justify-center shadow-sm">
                                <XCircle className="h-6 w-6" />
                            </button>
                        </div>

                        {isConfirmingSave ? (
                            <div className="text-center py-20 animate-in fade-in zoom-in duration-700">
                                <div className="h-24 w-24 rounded-[1.5rem] bg-primary-50 border border-primary-100 flex items-center justify-center mx-auto mb-8 shadow-sm">
                                    <CheckCircle2 className="h-12 w-12 text-primary-600" />
                                </div>
                                <h3 className="text-4xl font-black text-primary-950 mb-4 font-serif uppercase tracking-tighter">
                                    {isEditing.id === 0 ? "Publish Article?" : "Save Changes?"}
                                </h3>
                                <div className="text-[10px] text-primary-400 mb-12 space-y-3 font-bold uppercase tracking-widest max-w-sm mx-auto">
                                    <p>TITLE: <span className="text-primary-950">{formData.title}</span></p>
                                    <p>STATUS: <span className={cn(formData.status === 'Published' ? 'text-primary-600' : 'text-primary-300')}>{formData.status}</span></p>
                                </div>
                                <div className="flex gap-4 max-w-md mx-auto">
                                    <Button variant="ghost" className="flex-1 rounded-2xl text-primary-400 font-bold uppercase tracking-widest text-[10px] h-16" onClick={() => setIsConfirmingSave(false)}>Back to Editor</Button>
                                    <Button
                                        className="flex-1 bg-primary-950 hover:bg-primary-900 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] h-16 shadow-2xl shadow-primary-900/20"
                                        onClick={executeSave}
                                    >
                                        Confirm
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-12 relative z-10">
                                <div className="grid md:grid-cols-2 gap-10">
                                    <div className="space-y-4">
                                        <label className="text-[10px] uppercase text-primary-600 font-bold tracking-[0.3em] block">Article Title</label>
                                        <input
                                            value={formData.title || ''}
                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            placeholder="e.g. Health Tips for Diabetes"
                                            className="w-full bg-secondary/30 border-b-2 border-primary-50 py-4 text-2xl focus:outline-none focus:border-primary-500 transition-all font-serif font-black uppercase tracking-tight text-primary-950 placeholder:text-primary-100"
                                        />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] uppercase text-primary-600 font-bold tracking-[0.3em] block">Published Date</label>
                                        <input
                                            type="date"
                                            value={formData.published_date ? new Date(formData.published_date).toISOString().split('T')[0] : ''}
                                            onChange={(e) => setFormData({ ...formData, published_date: e.target.value })}
                                            className="w-full bg-secondary/30 border-b-2 border-primary-50 py-4 text-xl focus:outline-none focus:border-primary-500 transition-all font-bold uppercase tracking-widest text-primary-950 cursor-pointer"
                                        />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-10">
                                    <div className="space-y-4">
                                        <label className="text-[10px] uppercase text-primary-600 font-bold tracking-[0.3em] block">Author Name</label>
                                        <input
                                            value={formData.author || ''}
                                            onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                                            placeholder="Dr. William Asante"
                                            className="w-full bg-secondary/30 border-b-2 border-primary-50 py-4 text-xl focus:outline-none focus:border-primary-500 transition-all font-bold uppercase tracking-widest text-primary-950 placeholder:text-primary-100"
                                        />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] uppercase text-primary-600 font-bold tracking-[0.3em] block">Category</label>
                                        <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-thin">
                                            {CATEGORY_OPTIONS.map((cat) => (
                                                <button
                                                    key={cat}
                                                    type="button"
                                                    onClick={() => setFormData({ ...formData, category: cat })}
                                                    className={cn(
                                                        "px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border transition-all whitespace-nowrap",
                                                        formData.category === cat
                                                            ? 'bg-primary-950 border-primary-950 text-white shadow-xl shadow-primary-900/10'
                                                            : 'bg-white border-primary-50 text-primary-300 hover:border-primary-200'
                                                    )}
                                                >
                                                    {cat}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[10px] uppercase text-primary-600 font-bold tracking-[0.3em] block">Article Excerpt</label>
                                    <textarea
                                        className="w-full min-h-[100px] rounded-[2rem] border-primary-50 bg-secondary/30 px-8 py-6 text-lg focus:outline-none focus:border-primary-500 transition-all font-serif italic text-primary-950 placeholder:text-primary-100 leading-relaxed"
                                        value={formData.snippet || ''}
                                        onChange={(e) => setFormData({ ...formData, snippet: e.target.value })}
                                        placeholder="Brief executive summary..."
                                    />
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[10px] uppercase text-primary-600 font-bold tracking-[0.3em] block">Article Content (Markdown)</label>
                                    <textarea
                                        className="w-full min-h-[300px] rounded-[2rem] border-primary-50 bg-secondary/30 px-8 py-6 text-sm focus:outline-none focus:border-primary-500 transition-all font-mono text-primary-950 placeholder:text-primary-100 leading-relaxed"
                                        value={formData.content || ''}
                                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                        placeholder="# Start writing..."
                                    />
                                </div>

                                <div className="space-y-6">
                                    <label className="text-[10px] uppercase text-primary-600 font-bold tracking-[0.3em] block">Publication Status</label>
                                    <div className="flex gap-4">
                                        {STATUS_OPTIONS.map((status) => (
                                            <button
                                                key={status}
                                                type="button"
                                                onClick={() => setFormData({ ...formData, status: status as any })}
                                                className={cn(
                                                    "flex-1 p-6 rounded-2xl border transition-all shadow-sm text-left flex flex-col gap-2",
                                                    formData.status === status
                                                        ? (status === 'Published'
                                                            ? 'border-primary-500 bg-primary-50 ring-4 ring-primary-500/5'
                                                            : 'border-primary-500 bg-primary-50 ring-4 ring-primary-500/5')
                                                        : 'border-primary-50 bg-white hover:shadow-xl'
                                                )}
                                            >
                                                <span className="text-[10px] font-black uppercase tracking-widest text-primary-950">{status}</span>
                                                <span className="text-[10px] text-primary-300 font-bold uppercase tracking-wider">{status === 'Published' ? 'Visible on site' : 'Visible to staff only'}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="pt-8 border-t border-primary-50 flex gap-4">
                                    <Button
                                        className="flex-1 bg-primary-950 hover:bg-primary-900 text-white rounded-[2rem] font-black uppercase tracking-[0.3em] text-xs h-20 shadow-2xl shadow-primary-900/30 active:scale-95 transition-all"
                                        onClick={initiateSave}
                                        disabled={!formData.title || !formData.snippet}
                                    >
                                        {isEditing.id === 0 ? "Add Article" : "Save Changes"}
                                    </Button>
                                    <Button variant="ghost" className="flex-1 rounded-2xl text-primary-400 font-bold uppercase tracking-widest text-[10px] h-20" onClick={() => setIsEditing(null)}>Abort</Button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}
