import { useState } from "react"
import { DataTable, Column } from "../components/DataTable"
import { Edit, Trash2, Plus, Pill, Activity, Syringe, Baby, Heart, Apple, XCircle, Layers } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { useServices, useSupabaseMutation } from "@/lib/dataHooks"
import { useAuth } from "../context/AuthContext"
import type { Service } from "@/lib/dataStore"
import { cn } from "@/lib/utils"

const iconMap: Record<string, any> = { Pill, Activity, Syringe, Baby, Heart, Apple }
const iconOptions = Object.keys(iconMap)

export function ServiceManager() {
    const { data: services = [], refetch } = useServices()
    const { insert, update, remove } = useSupabaseMutation('services')
    const { hasPermission } = useAuth()

    // State
    const [isEditing, setIsEditing] = useState<Service | null>(null) // If null -> not editing. If { id: 0 } -> adding new.
    const [isDeleting, setIsDeleting] = useState<Service | null>(null)
    const [isConfirmingSave, setIsConfirmingSave] = useState(false)

    const [formData, setFormData] = useState<Partial<Service>>({})

    // Helpers
    const openAddModal = () => {
        const newService = { id: 0, title: "", category: "Wellness", description: "", icon: "Pill" } as unknown as Service
        setFormData(newService)
        setIsEditing(newService)
        setIsConfirmingSave(false)
    }

    const openEditModal = (service: Service) => {
        setFormData(service)
        setIsEditing(service)
        setIsConfirmingSave(false)
    }

    const initiateSave = () => {
        if (!isEditing) return
        if (!formData.title || !formData.description) return

        setIsConfirmingSave(true)
    }

    const executeSave = async () => {
        if (!isEditing) return

        const serviceData: any = {
            title: formData.title!,
            category: formData.category!,
            description: formData.description!,
            icon: formData.icon!
        }

        if (isEditing.id === 0) {
            // Add New
            const { error } = await insert(serviceData)
            if (error) {
                alert(`Error: ${error}`)
                return
            }
        } else {
            const { error } = await update(isEditing.id, serviceData)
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

    const columns: Column<Service>[] = [
        {
            header: "Icon",
            cell: (row) => {
                const Icon = iconMap[row.icon] || Pill
                return (
                    <div className="h-12 w-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center border border-primary-100 shadow-sm transition-all group-hover:scale-110">
                        <Icon className="h-6 w-6" />
                    </div>
                )
            }
        },
        {
            header: "Service Name",
            cell: (row) => (
                <div className="space-y-1">
                    <div className="font-black text-primary-950 font-serif text-lg leading-tight uppercase tracking-tight">{row.title}</div>
                    <div className="text-[10px] text-primary-300 font-bold uppercase tracking-widest leading-none">PRT_{String(row.id).padStart(3, '0')}</div>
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
            header: "Description",
            cell: (row) => (
                <div className="text-[10px] text-primary-400 font-medium max-w-xs line-clamp-2 uppercase tracking-wider leading-relaxed">
                    {row.description}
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
                        <span className="text-primary-600 font-bold tracking-[0.4em] uppercase text-[10px]">Clinic Services</span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-primary-950 font-serif leading-none uppercase">
                        Services <br /> <span className="text-neutral-200 italic font-medium">Management.</span>
                    </h1>
                </div>
                {hasPermission("services", "add") && (
                    <Button
                        size="lg"
                        className="gap-3 bg-primary-950 hover:bg-primary-800 text-white font-black uppercase tracking-widest text-xs h-16 px-10 rounded-full shadow-2xl shadow-primary-900/20 active:scale-95 transition-all"
                        onClick={openAddModal}
                    >
                        <Plus className="h-5 w-5" /> Add New Service
                    </Button>
                )}
            </div>

            <DataTable
                columns={columns}
                data={services}
                title="All Services"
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
                            <h3 className="text-3xl font-black text-primary-950 uppercase tracking-tighter font-serif mb-3 leading-none">Delete <span className="text-neutral-300 italic">Service?</span></h3>
                            <p className="text-primary-400 text-sm mb-10 leading-relaxed font-bold uppercase tracking-widest">
                                Remove <span className="text-primary-950">{isDeleting.title}</span> from <br /> the services list.<br /> This action is irreversible.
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
                    <div className="bg-white border border-primary-50 rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] max-w-xl w-full p-12 animate-in zoom-in-95 duration-500 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-full blur-[100px] -mr-32 -mt-32 opacity-30"></div>

                        <div className="flex justify-between items-center mb-12 relative z-10">
                            <div className="space-y-2">
                                <span className="text-primary-600 font-bold tracking-[0.4em] uppercase text-[10px] block">Service Details</span>
                                <h2 className="text-4xl font-black text-primary-950 font-serif uppercase tracking-tighter leading-none">
                                    {isEditing.id === 0 ? "Add" : "Edit"} <span className="text-neutral-300 italic">Service.</span>
                                </h2>
                            </div>
                            <button onClick={() => setIsEditing(null)} className="h-12 w-12 rounded-2xl bg-secondary text-primary-400 hover:bg-primary-950 hover:text-white transition-all flex items-center justify-center shadow-sm">
                                <XCircle className="h-6 w-6" />
                            </button>
                        </div>

                        <div className="space-y-10 relative z-10">
                            {isConfirmingSave ? (
                                <div className="text-center py-12 animate-in fade-in zoom-in duration-700">
                                    <div className="h-24 w-24 rounded-[1.5rem] bg-primary-50 border border-primary-100 flex items-center justify-center mx-auto mb-8 shadow-sm">
                                        <Activity className="h-12 w-12 text-primary-600" />
                                    </div>
                                    <h3 className="text-4xl font-black text-primary-950 mb-4 font-serif uppercase tracking-tighter">
                                        {isEditing.id === 0 ? "Add Service?" : "Save Changes?"}
                                    </h3>
                                    <div className="text-[10px] text-primary-400 mb-12 space-y-3 font-bold uppercase tracking-widest text-center">
                                        <p>SERVICE: <span className="text-primary-950">{formData.title}</span></p>
                                        <p>CATEGORY: <span className="text-primary-950">{formData.category}</span></p>
                                    </div>
                                    <div className="flex gap-4">
                                        <Button variant="ghost" className="flex-1 rounded-2xl text-primary-400 font-bold uppercase tracking-widest text-[10px] h-16" onClick={() => setIsConfirmingSave(false)}>Back to Edit</Button>
                                        <Button className="flex-1 bg-primary-950 hover:bg-primary-900 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] h-16 shadow-2xl shadow-primary-900/20" onClick={executeSave}>
                                            Confirm
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-10">
                                    <div className="space-y-4">
                                        <label className="text-[10px] uppercase text-primary-600 font-bold tracking-[0.3em] block">Service Name</label>
                                        <input
                                            value={formData.title || ''}
                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            placeholder="e.g. Health Consultation"
                                            className="w-full bg-secondary/30 border-b-2 border-primary-50 py-4 text-2xl focus:outline-none focus:border-primary-500 transition-all font-serif font-black uppercase tracking-tight text-primary-950 placeholder:text-primary-100"
                                        />
                                    </div>

                                    <div className="space-y-4">
                                        <label className="text-[10px] uppercase text-primary-600 font-bold tracking-[0.3em] block">Category</label>
                                        <div className="grid grid-cols-2 gap-4">
                                            {["Prescriptions", "Consultations", "Wellness", "Specialized"].map((cat) => (
                                                <button
                                                    key={cat}
                                                    type="button"
                                                    onClick={() => setFormData({ ...formData, category: cat as any })}
                                                    className={cn(
                                                        "p-5 text-[10px] font-black uppercase tracking-[0.2em] border rounded-2xl transition-all shadow-sm",
                                                        formData.category === cat
                                                            ? 'bg-primary-950 border-primary-950 text-white shadow-xl shadow-primary-900/20'
                                                            : 'bg-white border-primary-50 text-primary-300 hover:border-primary-200'
                                                    )}
                                                >
                                                    {cat}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <label className="text-[10px] uppercase text-primary-600 font-bold tracking-[0.3em] block">Select Icon</label>
                                        <div className="flex gap-4 flex-wrap">
                                            {iconOptions.map(iconName => {
                                                const Icon = iconMap[iconName]
                                                return (
                                                    <button
                                                        key={iconName}
                                                        type="button"
                                                        onClick={() => setFormData({ ...formData, icon: iconName })}
                                                        className={cn(
                                                            "h-14 w-14 flex items-center justify-center rounded-2xl border transition-all shadow-sm",
                                                            formData.icon === iconName
                                                                ? 'bg-primary-50 border-primary-500 text-primary-600 shadow-xl shadow-primary-500/10'
                                                                : 'bg-white border-primary-50 text-primary-100 hover:border-primary-200'
                                                        )}
                                                        title={iconName}
                                                    >
                                                        <Icon className="h-6 w-6" />
                                                    </button>
                                                )
                                            })}
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <label className="text-[10px] uppercase text-primary-600 font-bold tracking-[0.3em] block">Service Description</label>
                                        <textarea
                                            className="w-full min-h-[140px] rounded-[2rem] border-primary-50 bg-secondary/30 px-8 py-6 text-lg focus:outline-none focus:border-primary-500 transition-all font-serif italic text-primary-950 placeholder:text-primary-100 leading-relaxed"
                                            value={formData.description || ''}
                                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                            placeholder="Define the protocol scope..."
                                        />
                                    </div>

                                    <div className="pt-8 border-t border-primary-50 flex gap-4">
                                        <Button
                                            className="flex-1 bg-primary-950 hover:bg-primary-800 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] h-16 shadow-2xl shadow-primary-900/20 active:scale-95 transition-all"
                                            onClick={initiateSave}
                                            disabled={!formData.title || !formData.description}
                                        >
                                            {isEditing.id === 0 ? "Add Service" : "Save Changes"}
                                        </Button>
                                        <Button variant="ghost" className="flex-1 rounded-2xl text-primary-400 font-bold uppercase tracking-widest text-[10px] h-16" onClick={() => setIsEditing(null)}>Abort</Button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
