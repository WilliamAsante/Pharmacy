import { useState } from "react"
import { DataTable, Column } from "../components/DataTable"
import { Edit, Trash2, CheckCircle2, XCircle, UserPlus, Shield, User, Briefcase, MapPin } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { useStaff, useSupabaseMutation } from "@/lib/dataHooks"
import { useAuth } from "../context/AuthContext"
import type { Staff } from "@/lib/dataStore"
import { cn } from "@/lib/utils"

export function StaffManager() {
    const { data: staff = [], isLoading, refetch } = useStaff()
    const { insert, update, remove } = useSupabaseMutation('staff')
    const { hasPermission } = useAuth()

    // State
    const [isEditing, setIsEditing] = useState<Staff | null>(null) // If null -> not editing. If { id: 0 } -> adding new.
    const [isDeleting, setIsDeleting] = useState<Staff | null>(null)
    const [isConfirmingSave, setIsConfirmingSave] = useState(false)
    const [isCreating, setIsCreating] = useState(false) // Toggle for the "Create New" view

    // Form Data
    const [formData, setFormData] = useState<Partial<Staff> & {
        email?: string,
        password?: string,
        createAccount?: boolean,
        systemRole?: 'admin' | 'staff'
    }>({
        createAccount: true,
        systemRole: 'staff'
    })

    // Helpers
    const openEditModal = (member: Staff) => {
        setFormData(member)
        setIsEditing(member)
        setIsCreating(false)
        setIsConfirmingSave(false)
    }

    const openCreateMode = () => {
        setFormData({
            id: 0,
            createAccount: true,
            systemRole: 'staff',
            role: 'Pharmacy Assistant'
        })
        setIsEditing({ id: 0 } as Staff)
        setIsCreating(true)
        setIsConfirmingSave(false)
    }

    const initiateSave = () => {
        if (!isEditing) return
        if (!formData.name || !formData.role) {
            alert("Please fill in Name and Job Role")
            return
        }
        if (isCreating && formData.createAccount) {
            if (!formData.email || !formData.password) {
                alert("Email and Password are required for new accounts")
                return
            }
        }

        setIsConfirmingSave(true)
    }

    const executeSave = async () => {
        if (!isEditing) return

        // In local mode, we just log the account creation intent
        if (isEditing.id === 0 && formData.createAccount && formData.email && formData.password) {
            console.log(`Account created locally: ${formData.email} with role ${formData.systemRole}`);
        }

        const staffData: any = {
            name: formData.name!,
            role: formData.role!,
            credentials: formData.credentials || '',
            display_order: formData.display_order || staff.length + 1,
            bio: formData.bio || null,
            image: formData.image || null
        }

        if (isEditing.id === 0) {
            const { error } = await insert(staffData)
            if (error) {
                alert(`Error: ${error}`)
                return
            }
        } else {
            const { error } = await update(isEditing.id, staffData)
            if (error) {
                alert(`Error: ${error}`)
                return
            }
        }

        await refetch()
        setIsEditing(null)
        setIsCreating(false)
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

    const columns: Column<Staff>[] = [
        {
            header: "Staff Name",
            cell: (row) => (
                <div className="flex items-center gap-6">
                    <div className="h-16 w-16 rounded-[1.2rem] bg-secondary border border-primary-50 flex items-center justify-center overflow-hidden shrink-0 group hover:border-primary-200 transition-all shadow-sm">
                        {row.image ? (
                            <img src={row.image} alt={row.name} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        ) : (
                            <div className="text-xl text-primary-200 font-serif font-black italic">{(row.name || 'P').substring(0, 1)}</div>
                        )}
                    </div>
                    <div className="space-y-1">
                        <span className="font-black text-primary-950 font-serif text-lg leading-tight uppercase tracking-tight block">{row.name}</span>
                        <span className="text-[10px] text-primary-300 font-bold uppercase tracking-widest">{row.credentials || 'Staff Member'}</span>
                    </div>
                </div>
            )
        },
        {
            header: "Role",
            cell: (row) => (
                <div className="flex items-center gap-2">
                    <Briefcase className="h-3.5 w-3.5 text-primary-200" />
                    <span className="text-primary-900 font-bold uppercase tracking-widest text-[10px]">{row.role}</span>
                </div>
            )
        },
        {
            header: "Location",
            cell: () => (
                <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-primary-200" />
                    <span className="text-primary-400 font-bold uppercase tracking-widest text-[10px]">Main Clinic</span>
                </div>
            )
        },
        {
            header: "Actions",
            className: "text-right",
            cell: (row) => (
                <div className="flex justify-end gap-3">
                    {hasPermission("staff", "edit") && (
                        <Button
                            variant="outline"
                            size="sm"
                            className="h-10 w-10 p-0 rounded-xl border-primary-50 text-primary-400 hover:text-primary-950 hover:bg-white transition-all shadow-sm"
                            onClick={() => openEditModal(row)}
                        >
                            <Edit className="h-4 w-4" />
                        </Button>
                    )}
                    {hasPermission("staff", "delete") && (
                        <Button
                            variant="outline"
                            size="sm"
                            className="h-10 w-10 p-0 rounded-xl border-primary-50 text-primary-400 hover:text-rose-600 hover:bg-rose-50 transition-all shadow-sm"
                            onClick={() => setIsDeleting(row)}
                        >
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    )}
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
                        <span className="text-primary-600 font-bold tracking-[0.4em] uppercase text-[10px]">Admin Portal</span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-primary-950 font-serif leading-none uppercase">
                        Staff <br /> <span className="text-neutral-200 italic font-medium">Management.</span>
                    </h1>
                </div>
                {!isCreating && (
                    <Button
                        size="lg"
                        className="gap-3 bg-primary-950 hover:bg-primary-800 text-white font-black uppercase tracking-widest text-xs h-16 px-10 rounded-full shadow-2xl shadow-primary-900/20 active:scale-95 transition-all"
                        onClick={openCreateMode}
                    >
                        <UserPlus className="h-5 w-5" /> Add Staff Member
                    </Button>
                )}
            </div>

            {/* Create New Staff Form (Cinematic Light Reveal) */}
            {isCreating && (
                <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
                    <div className="rounded-[3rem] border border-primary-50 bg-white/50 backdrop-blur-sm shadow-[0_50px_100px_-20px_rgba(0,0,0,0.05)] overflow-hidden relative">
                        {/* Decorative Detail */}
                        <div className="absolute top-0 right-0 w-80 h-80 bg-primary-50 rounded-full blur-[120px] -mr-40 -mt-40 opacity-30 pointer-events-none"></div>

                        <div className="flex flex-col space-y-1.5 p-12 border-b border-primary-50 relative z-10">
                            <div className="flex justify-between items-center">
                                <div className="space-y-2">
                                    <span className="text-primary-600 font-bold tracking-[0.4em] uppercase text-[10px] block">New Staff Member</span>
                                    <h3 className="text-4xl font-black text-primary-950 font-serif uppercase tracking-tighter leading-none">Add <span className="text-neutral-300 italic">Staff.</span></h3>
                                </div>
                                <Button variant="ghost" className="h-12 w-12 rounded-2xl bg-secondary text-primary-400 hover:bg-primary-950 hover:text-white transition-all shadow-sm" onClick={() => setIsCreating(false)}>
                                    <XCircle className="h-6 w-6" />
                                </Button>
                            </div>
                        </div>
                        <div className="p-12 relative z-10">
                            <div className="grid md:grid-cols-2 gap-16">
                                {/* Column 1: Registry Authentication */}
                                <div className="space-y-10">
                                    <div className="flex items-center gap-4">
                                        <div className="h-10 w-10 rounded-xl bg-primary-950 flex items-center justify-center">
                                            <Shield className="h-5 w-5 text-white" />
                                        </div>
                                        <h3 className="font-serif font-black text-2xl text-primary-950 uppercase tracking-tight">1. Login <span className="text-neutral-300 italic">Details.</span></h3>
                                    </div>

                                    <div className="space-y-8">
                                        <div className="space-y-4">
                                            <label className="text-[10px] uppercase text-primary-400 font-black tracking-[0.3em] block">Email Address</label>
                                            <input
                                                placeholder="email@example.com"
                                                className="w-full bg-secondary/30 border-b-2 border-primary-50 py-4 text-xl focus:outline-none focus:border-primary-500 transition-all font-serif font-black uppercase tracking-tight text-primary-950"
                                                value={formData.email || ""}
                                                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                                            />
                                        </div>
                                        <div className="space-y-4">
                                            <label className="text-[10px] uppercase text-primary-400 font-black tracking-[0.3em] block">Password</label>
                                            <input
                                                type="password"
                                                placeholder="••••••••••••"
                                                className="w-full bg-secondary/30 border-b-2 border-primary-50 py-4 text-xl focus:outline-none focus:border-primary-500 transition-all text-primary-950"
                                                value={formData.password || ""}
                                                onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                                            />
                                        </div>
                                        <div className="space-y-6">
                                            <label className="text-[10px] uppercase text-primary-400 font-black tracking-[0.3em] block">User Role</label>
                                            <div className="flex gap-4">
                                                <label className={`flex-1 cursor-pointer border rounded-2xl p-6 transition-all shadow-sm flex flex-col gap-2 ${formData.systemRole === 'admin' ? 'border-primary-500 bg-primary-50 ring-4 ring-primary-500/5' : 'border-primary-50 bg-white hover:shadow-xl'}`}>
                                                    <input
                                                        type="radio"
                                                        name="role"
                                                        className="sr-only"
                                                        checked={formData.systemRole === 'admin'}
                                                        onChange={() => setFormData(prev => ({ ...prev, systemRole: 'admin' }))}
                                                    />
                                                    <div className="flex items-center gap-2">
                                                        <Shield className={cn("h-4 w-4", formData.systemRole === 'admin' ? "text-primary-600" : "text-primary-100")} />
                                                        <span className="text-[10px] font-black uppercase tracking-widest text-primary-950">Administrator</span>
                                                    </div>
                                                    <p className="text-[10px] text-primary-300 font-bold uppercase tracking-wider">Full Access</p>
                                                </label>
                                                <label className={`flex-1 cursor-pointer border rounded-2xl p-6 transition-all shadow-sm flex flex-col gap-2 ${formData.systemRole === 'staff' ? 'border-primary-500 bg-primary-50 ring-4 ring-primary-500/5' : 'border-primary-50 bg-white hover:shadow-xl'}`}>
                                                    <input
                                                        type="radio"
                                                        name="role"
                                                        className="sr-only"
                                                        checked={formData.systemRole === 'staff'}
                                                        onChange={() => setFormData(prev => ({ ...prev, systemRole: 'staff' }))}
                                                    />
                                                    <div className="flex items-center gap-2">
                                                        <User className={cn("h-4 w-4", formData.systemRole === 'staff' ? "text-primary-600" : "text-primary-100")} />
                                                        <span className="text-[10px] font-black uppercase tracking-widest text-primary-950">Staff User</span>
                                                    </div>
                                                    <p className="text-[10px] text-primary-300 font-bold uppercase tracking-wider">Limited Access</p>
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Column 2: Public Profile Details */}
                                <div className="space-y-10">
                                    <div className="flex items-center gap-4">
                                        <div className="h-10 w-10 rounded-xl bg-primary-50 flex items-center justify-center">
                                            <User className="h-5 w-5 text-primary-600" />
                                        </div>
                                        <h3 className="font-serif font-black text-2xl text-primary-950 uppercase tracking-tight">2. Profile <span className="text-neutral-300 italic">Info.</span></h3>
                                    </div>

                                    <div className="space-y-8">
                                        <div className="space-y-4">
                                            <label className="text-[10px] uppercase text-primary-400 font-black tracking-[0.3em] block">Full Name</label>
                                            <input
                                                placeholder="e.g. Dr. William Asante"
                                                className="w-full bg-secondary/30 border-b-2 border-primary-50 py-4 text-xl focus:outline-none focus:border-primary-500 transition-all font-serif font-black uppercase tracking-tight text-primary-950"
                                                value={formData.name || ""}
                                                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                            />
                                        </div>
                                        <div className="space-y-4">
                                            <label className="text-[10px] uppercase text-primary-400 font-black tracking-[0.3em] block">Job Role</label>
                                            <select
                                                className="w-full bg-secondary/30 border-b-2 border-primary-50 py-4 text-lg focus:outline-none focus:border-primary-600 transition-all font-bold uppercase tracking-widest text-primary-950 appearance-none cursor-pointer"
                                                value={formData.role || "Pharmacy Assistant"}
                                                onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value }))}
                                            >
                                                <option value="Head Pharmacist">Head Pharmacist</option>
                                                <option value="Senior Pharmacist">Senior Pharmacist</option>
                                                <option value="Pharmacy Assistant">Pharmacy Assistant</option>
                                                <option value="Administrator">Administrator</option>
                                            </select>
                                        </div>
                                        <div className="space-y-4">
                                            <label className="text-[10px] uppercase text-primary-400 font-black tracking-[0.3em] block">Qualifications</label>
                                            <input
                                                placeholder="e.g. PharmD, BPharm, MPhil"
                                                className="w-full bg-secondary/30 border-b-2 border-primary-50 py-4 text-lg focus:outline-none focus:border-primary-500 transition-all font-bold uppercase tracking-widest text-primary-950"
                                                value={formData.credentials || ""}
                                                onChange={(e) => setFormData(prev => ({ ...prev, credentials: e.target.value }))}
                                            />
                                        </div>

                                        <div className="pt-8">
                                            {isConfirmingSave ? (
                                                <Button
                                                    className="w-full h-20 bg-primary-600 hover:bg-primary-700 text-white rounded-[2rem] font-black uppercase tracking-[0.3em] text-xs shadow-2xl shadow-primary-600/30 active:scale-95 transition-all"
                                                    onClick={executeSave}
                                                >
                                                    <CheckCircle2 className="mr-3 h-5 w-5" /> Confirm & Add
                                                </Button>
                                            ) : (
                                                <Button
                                                    className="w-full h-20 bg-primary-950 hover:bg-primary-900 text-white rounded-[2rem] font-black uppercase tracking-[0.3em] text-xs shadow-2xl shadow-primary-900/40 active:scale-95 transition-all"
                                                    onClick={initiateSave}
                                                >
                                                    Add Staff Member
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {isLoading ? (
                <div className="text-center py-32 text-primary-200 font-black uppercase tracking-[0.4em] text-[10px] animate-pulse">Loading staff list...</div>
            ) : (
                <DataTable
                    columns={columns}
                    data={staff}
                    title="Staff Members"
                />
            )}

            {/* Edit Modal (Sophisticated Registry Form for existing staff) */}
            {isEditing && !isCreating && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-primary-950/20 p-6 backdrop-blur-xl animate-in fade-in duration-500">
                    <div className="bg-white border border-primary-50 rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] max-w-xl w-full p-12 animate-in zoom-in-95 duration-500 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-full blur-[100px] -mr-32 -mt-32 opacity-30"></div>

                        <div className="flex justify-between items-center mb-12 relative z-10">
                            <div className="space-y-2">
                                <span className="text-primary-600 font-bold tracking-[0.4em] uppercase text-[10px] block">Profile Details</span>
                                <h2 className="text-4xl font-black text-primary-950 font-serif uppercase tracking-tighter leading-none">Edit <span className="text-neutral-300 italic">Staff.</span></h2>
                            </div>
                            <button onClick={() => setIsEditing(null)} className="h-12 w-12 rounded-2xl bg-secondary text-primary-400 hover:bg-primary-950 hover:text-white transition-all flex items-center justify-center shadow-sm">
                                <XCircle className="h-6 w-6" />
                            </button>
                        </div>
                        <div className="space-y-10 relative z-10">
                            <div className="space-y-4">
                                <label className="text-[10px] uppercase text-primary-400 font-black tracking-[0.3em]">Full Name</label>
                                <input
                                    className="w-full bg-secondary/30 border-b-2 border-primary-50 py-4 text-2xl focus:outline-none focus:border-primary-500 transition-all font-serif font-black uppercase tracking-tight text-primary-950"
                                    value={formData.name || ""}
                                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-10">
                                <div className="space-y-4">
                                    <label className="text-[10px] uppercase text-primary-400 font-black tracking-[0.3em]">Job Role</label>
                                    <select
                                        className="w-full bg-secondary/30 border-b-2 border-primary-50 py-4 text-lg focus:outline-none focus:border-primary-600 transition-all font-bold uppercase tracking-widest text-primary-950 appearance-none cursor-pointer"
                                        value={formData.role || "Pharmacy Assistant"}
                                        onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value }))}
                                    >
                                        <option value="Head Pharmacist">Head Pharmacist</option>
                                        <option value="Senior Pharmacist">Senior Pharmacist</option>
                                        <option value="Pharmacy Assistant">Pharmacy Assistant</option>
                                        <option value="Administrator">Administrator</option>
                                    </select>
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] uppercase text-primary-400 font-black tracking-[0.3em]">Qualifications</label>
                                    <input
                                        className="w-full bg-secondary/30 border-b-2 border-primary-50 py-4 text-lg focus:outline-none focus:border-primary-500 transition-all font-bold uppercase tracking-widest text-primary-950"
                                        value={formData.credentials || ""}
                                        onChange={(e) => setFormData(prev => ({ ...prev, credentials: e.target.value }))}
                                    />
                                </div>
                            </div>
                            <div className="pt-8 flex gap-4">
                                <Button variant="ghost" className="flex-1 rounded-2xl text-primary-400 font-bold uppercase tracking-widest text-[10px] h-16" onClick={() => setIsEditing(null)}>Cancel</Button>
                                {isConfirmingSave ? (
                                    <Button className="flex-1 bg-primary-600 hover:bg-primary-700 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] h-16 shadow-xl shadow-primary-100" onClick={executeSave}>
                                        <CheckCircle2 className="h-5 w-5 mr-3" /> AUTHORIZE
                                    </Button>
                                ) : (
                                    <Button className="flex-1 bg-primary-950 hover:bg-primary-900 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] h-16 shadow-2xl shadow-primary-900/20" onClick={initiateSave}>Save Changes</Button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation - Cinematic Purge Reveal */}
            {isDeleting && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-primary-950/20 p-6 backdrop-blur-xl animate-in fade-in duration-500">
                    <div className="bg-white border border-primary-50 rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] max-w-sm w-full p-12 animate-in zoom-in-95 duration-500 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-48 h-48 bg-rose-50 rounded-full blur-[80px] -mr-24 -mt-24 opacity-40"></div>
                        <div className="text-center relative z-10">
                            <div className="h-20 w-20 rounded-[1.5rem] bg-rose-50 flex items-center justify-center mx-auto mb-8 border border-rose-100 shadow-sm">
                                <Trash2 className="h-10 w-10 text-rose-600" />
                            </div>
                            <h3 className="text-3xl font-black text-primary-950 uppercase tracking-tighter font-serif mb-3 leading-none">Remove <span className="text-neutral-300 italic">Staff?</span></h3>
                            <p className="text-primary-400 text-sm mb-10 leading-relaxed font-bold uppercase tracking-widest">
                                Remove <span className="text-primary-950">{isDeleting.name}</span> from <br /> the staff list.<br /> This action is irreversible.
                            </p>
                            <div className="flex gap-4">
                                <Button variant="ghost" className="flex-1 rounded-2xl text-primary-400 font-bold uppercase tracking-widest text-[10px] h-14" onClick={() => setIsDeleting(null)}>Cancel</Button>
                                <Button className="flex-1 bg-rose-600 hover:bg-rose-700 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] h-14 shadow-xl shadow-rose-200" onClick={executeDelete}>Delete</Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
