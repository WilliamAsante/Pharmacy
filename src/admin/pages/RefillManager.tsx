import { useState } from "react"
import { DataTable, Column } from "../components/DataTable"
import { Eye, Download, CheckCircle, Clock, XCircle, Pill } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { useRefillRequests, useSupabaseMutation } from "@/lib/dataHooks"
import { useAuth } from "../context/AuthContext"
import { cn } from "@/lib/utils"

export function RefillManager() {
    const { user } = useAuth()
    const { data: requests = [], isLoading, refetch } = useRefillRequests()
    const { update } = useSupabaseMutation('refill_requests')
    const [selectedRequest, setSelectedRequest] = useState<any | null>(null)
    const [confirmAction, setConfirmAction] = useState<'ready' | 'cancel' | null>(null)

    const handleDownload = (url: string | null) => {
        if (url) {
            window.open(url, '_blank')
        } else {
            alert("No file attached")
        }
    }

    const updateStatus = async (status: "Pending" | "Ready" | "Completed" | "Cancelled") => {
        if (!selectedRequest) return

        const updates: any = { status }
        if ((status === 'Completed' || status === 'Cancelled') && user?.id) {
            updates.handled_by = user.id
        }

        const { error } = await update(selectedRequest.id, updates)

        if (!error) {
            await refetch()
            setSelectedRequest(null)
            setConfirmAction(null)
        }
    }

    const columns: Column<any>[] = [
        {
            header: "Patient Name",
            cell: (row) => (
                <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600 font-black text-lg font-serif">
                        {(row.guest_name || 'A').substring(0, 1)}
                    </div>
                    <div>
                        <div className="font-black text-primary-950 font-serif text-lg leading-tight uppercase tracking-tight">{row.guest_name || 'Anonymous Patient'}</div>
                        <div className="text-[10px] text-primary-300 font-bold uppercase tracking-widest">{row.contact_info}</div>
                    </div>
                </div>
            )
        },
        {
            header: "Medication",
            cell: (row) => (
                <div className="space-y-1">
                    <div className="text-primary-900 font-bold flex items-center gap-2">
                        <Pill className="h-3.5 w-3.5 text-primary-300" />
                        {row.medication_name}
                    </div>
                    <div className="text-[10px] text-primary-400 font-medium line-clamp-1 max-w-[200px] uppercase tracking-wider">{row.notes}</div>
                </div>
            )
        },
        {
            header: "Handled By",
            cell: (row) => row.handler?.username ? (
                <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-primary-500"></span>
                    <span className="text-[10px] font-black text-primary-950 uppercase tracking-[0.2em] bg-primary-50 px-4 py-2 rounded-full border border-primary-100">
                        {row.handler.username}
                    </span>
                </div>
            ) : <span className="text-[10px] text-primary-100 font-bold uppercase tracking-widest">- NO ASSIGNMENT -</span>
        },
        {
            header: "Prescription",
            cell: (row) => row.prescription_url ? (
                <span className="inline-flex items-center text-[10px] font-black text-sky-600 bg-sky-50 px-4 py-2 rounded-full border border-sky-100 uppercase tracking-widest">
                    Verified
                </span>
            ) : (
                <span className="text-[10px] text-primary-100 font-bold uppercase tracking-widest opacity-50">No File</span>
            )
        },
        {
            header: "Status",
            cell: (row) => {
                const statusStyles: Record<string, string> = {
                    "Pending": "bg-amber-50 text-amber-600 border-amber-100",
                    "Ready": "bg-sky-50 text-sky-600 border-sky-100",
                    "Completed": "bg-primary-50 text-primary-600 border-primary-100",
                    "Cancelled": "bg-rose-50 text-rose-600 border-rose-100",
                }
                const icons: Record<string, any> = {
                    "Pending": Clock,
                    "Ready": CheckCircle,
                    "Completed": CheckCircle,
                    "Cancelled": XCircle,
                }
                const Icon = icons[row.status] || Clock

                return (
                    <span className={cn("inline-flex items-center px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border", statusStyles[row.status])}>
                        <Icon className="w-3.5 h-3.5 mr-2" />
                        {row.status}
                    </span>
                )
            }
        },
        {
            header: "Actions",
            className: "text-right",
            cell: (row) => (
                <div className="flex justify-end gap-3">
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-10 w-10 p-0 rounded-xl border-primary-50 hover:bg-primary-950 hover:text-white transition-all shadow-sm"
                        onClick={() => {
                            setSelectedRequest(row)
                            setConfirmAction(null)
                        }}
                    >
                        <Eye className="h-4 w-4" />
                    </Button>
                    {row.prescription_url && (
                        <Button
                            variant="outline"
                            size="sm"
                            className="h-10 w-10 p-0 rounded-xl border-primary-50 hover:bg-sky-600 hover:text-white transition-all shadow-sm"
                            onClick={() => handleDownload(row.prescription_url)}
                        >
                            <Download className="h-4 w-4" />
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
                        <span className="text-primary-600 font-bold tracking-[0.4em] uppercase text-[10px]">Order Management</span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-primary-950 font-serif leading-none uppercase">
                        Refill <br /> <span className="text-neutral-200 italic font-medium">Requests.</span>
                    </h1>
                </div>
                <div className="hidden md:flex flex-col items-end text-right">
                    <span className="text-[10px] font-black text-primary-300 uppercase tracking-widest mb-1">Request Queue</span>
                    <span className="text-4xl font-black text-primary-950 font-serif">{requests.filter(r => r.status === 'Pending').length} PENDING</span>
                </div>
            </div>

            {isLoading ? (
                <div className="text-center py-32 text-primary-200 font-black uppercase tracking-[0.4em] text-[10px] animate-pulse">Loading requests...</div>
            ) : (
                <DataTable
                    columns={columns}
                    data={requests}
                    title="Recent Requests"
                />
            )}

            {/* View Details Modal - Cinematic Light Reveal */}
            {selectedRequest && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-primary-950/20 p-6 backdrop-blur-xl animate-in fade-in duration-500">
                    <div className="bg-white border border-primary-50 rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] max-w-xl w-full p-12 animate-in zoom-in-95 duration-500 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-full blur-[100px] -mr-32 -mt-32 opacity-30"></div>

                        <div className="flex justify-between items-start mb-12 relative z-10">
                            <div className="space-y-2">
                                <span className="text-primary-600 font-bold tracking-[0.4em] uppercase text-[10px] block">Request Details</span>
                                <h2 className="text-4xl font-black text-primary-950 font-serif uppercase tracking-tighter">Review <span className="text-neutral-300 italic">Request.</span></h2>
                            </div>
                            <button onClick={() => setSelectedRequest(null)} className="h-12 w-12 rounded-2xl bg-secondary text-primary-400 hover:bg-primary-950 hover:text-white transition-all flex items-center justify-center shadow-sm">
                                <XCircle className="h-6 w-6" />
                            </button>
                        </div>

                        <div className="space-y-10 relative z-10">
                            <div className="group border-l-4 border-primary-500 pl-8 transition-all hover:border-primary-950">
                                <label className="text-[10px] uppercase text-primary-300 font-black tracking-widest block mb-3">Patient Name</label>
                                <p className="text-primary-950 font-black text-3xl font-serif leading-none mb-2 uppercase tracking-tight">{selectedRequest.guest_name || 'Anonymous'}</p>
                                <p className="text-sm text-primary-400 font-bold tracking-widest uppercase">{selectedRequest.contact_info}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-10">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase text-primary-300 font-black tracking-widest block">Medication</label>
                                    <p className="text-primary-950 font-bold text-xl font-serif uppercase tracking-tight">{selectedRequest.medication_name}</p>
                                </div>
                                <div className="space-y-2 text-right">
                                    <label className="text-[10px] uppercase text-primary-300 font-black tracking-widest block">Status</label>
                                    <span className={cn(
                                        "inline-block px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all duration-700",
                                        selectedRequest.status === 'Pending' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                                            selectedRequest.status === 'Ready' ? 'bg-sky-50 text-sky-600 border-sky-100' :
                                                selectedRequest.status === 'Completed' ? 'bg-primary-50 text-primary-600 border-primary-100' :
                                                    'bg-rose-50 text-rose-600 border-rose-100'
                                    )}>
                                        {selectedRequest.status}
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-3 p-8 bg-secondary/30 rounded-[2rem] border border-primary-50">
                                <label className="text-[10px] uppercase text-primary-400 font-black tracking-widest block">Notes</label>
                                <p className="text-primary-950 text-lg font-serif italic leading-relaxed">"{selectedRequest.notes || 'No notes provided.'}"</p>
                            </div>

                            {selectedRequest.prescription_url && (
                                <Button
                                    variant="outline"
                                    className="w-full h-16 rounded-2xl border-primary-50 gap-3 text-xs font-black uppercase tracking-[0.2em] hover:bg-sky-600 hover:text-white hover:border-sky-600 transition-all shadow-sm"
                                    onClick={() => handleDownload(selectedRequest.prescription_url)}
                                >
                                    <Download className="h-5 w-5" /> Download Prescription
                                </Button>
                            )}

                            <div className="pt-6 space-y-4">
                                {confirmAction === 'ready' && (
                                    <div className="bg-sky-50 border border-sky-100 rounded-[2rem] p-8 animate-in slide-in-from-bottom-4 duration-500">
                                        <p className="text-sky-900 font-black text-xl font-serif mb-2">Mark as Ready?</p>
                                        <p className="text-sky-600 text-sm font-medium mb-6">This will notify the patient that their order is ready for pickup.</p>
                                        <div className="flex gap-3">
                                            <Button className="h-14 bg-sky-600 hover:bg-sky-700 text-white flex-1 rounded-xl text-xs font-bold uppercase tracking-widest" onClick={() => updateStatus("Ready")}>
                                                Confirm
                                            </Button>
                                            <Button variant="ghost" className="h-14 flex-1 rounded-xl text-xs font-bold uppercase tracking-widest text-sky-400 hover:bg-white" onClick={() => setConfirmAction(null)}>
                                                Cancel
                                            </Button>
                                        </div>
                                    </div>
                                )}

                                {confirmAction === 'cancel' && (
                                    <div className="bg-rose-50 border border-rose-100 rounded-[2rem] p-8 animate-in slide-in-from-bottom-4 duration-500">
                                        <p className="text-rose-900 font-black text-xl font-serif mb-2">Cancel Request?</p>
                                        <p className="text-rose-600 text-sm font-medium mb-6">This action cannot be undone. The patient will be notified.</p>
                                        <div className="flex gap-3">
                                            <Button className="h-14 bg-rose-600 hover:bg-rose-700 text-white flex-1 rounded-xl text-xs font-bold uppercase tracking-widest" onClick={() => updateStatus("Cancelled")}>
                                                Confirm Cancel
                                            </Button>
                                            <Button variant="ghost" className="h-14 flex-1 rounded-xl text-xs font-bold uppercase tracking-widest text-rose-400 hover:bg-white" onClick={() => setConfirmAction(null)}>
                                                Back
                                            </Button>
                                        </div>
                                    </div>
                                )}

                                {!confirmAction && (
                                    <div className="flex gap-4">
                                        {selectedRequest.status === "Pending" && (
                                            <>
                                                <Button
                                                    className="h-16 flex-1 bg-primary-950 hover:bg-primary-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl shadow-primary-900/20"
                                                    onClick={() => setConfirmAction('ready')}
                                                >
                                                    Mark as Ready
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    className="h-16 flex-1 text-rose-600 border-rose-50 hover:bg-rose-600 hover:text-white transition-all rounded-2xl text-[10px] font-black uppercase tracking-[0.2em]"
                                                    onClick={() => setConfirmAction('cancel')}
                                                >
                                                    Cancel Request
                                                </Button>
                                            </>
                                        )}
                                        {selectedRequest.status === "Ready" && (
                                            <>
                                                <Button
                                                    className="h-16 flex-1 bg-primary-600 hover:bg-primary-700 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em]"
                                                    onClick={() => updateStatus("Completed")}
                                                >
                                                    Complete Order
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    className="h-16 flex-1 text-rose-600 border-rose-50 hover:bg-rose-600 hover:text-white transition-all rounded-2xl text-[10px] font-black uppercase tracking-[0.2em]"
                                                    onClick={() => setConfirmAction('cancel')}
                                                >
                                                    Cancel Request
                                                </Button>
                                            </>
                                        )}
                                        {(selectedRequest.status === "Completed" || selectedRequest.status === "Cancelled") && (
                                            <div className="w-full">
                                                <Button disabled className="w-full h-16 bg-primary-50 text-primary-300 border-0 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] opacity-50">
                                                    Order {selectedRequest.status}
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
