import { useState, useMemo } from "react"
import { ChevronLeft, ChevronRight, Search } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"

// Standard Light Input for Registry Portal
const RegistryInput = ({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) => (
    <input
        className={cn(
            "flex h-12 w-full rounded-2xl border border-primary-50 bg-primary-50/30 px-5 py-2 text-sm text-primary-950 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-primary-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/20 focus-visible:border-primary-500 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-300",
            className
        )}
        {...props}
    />
)

export interface Column<T> {
    header: string
    accessorKey?: keyof T
    cell?: (item: T) => React.ReactNode
    className?: string
}

interface DataTableProps<T> {
    columns: Column<T>[]
    data: T[]
    searchPlaceholder?: string
    onSearch?: (term: string) => void
    title?: string
    action?: React.ReactNode
    pageSize?: number
}

export function DataTable<T extends { id: string | number }>({
    columns,
    data,
    searchPlaceholder = "Search...",
    title,
    action,
    pageSize = 10
}: DataTableProps<T>) {
    const [currentPage, setCurrentPage] = useState(1)
    const [searchTerm, setSearchTerm] = useState("")

    // Filter data based on search term
    const filteredData = useMemo(() => {
        if (!searchTerm) return data
        const lowerTerm = searchTerm.toLowerCase()

        return data.filter((item: any) => {
            return Object.values(item).some(val =>
                String(val).toLowerCase().includes(lowerTerm)
            )
        })
    }, [data, searchTerm])

    // Calculate pagination
    const totalPages = Math.ceil(filteredData.length / pageSize)
    const startIndex = (currentPage - 1) * pageSize
    const endIndex = Math.min(startIndex + pageSize, filteredData.length)
    const currentData = filteredData.slice(startIndex, endIndex)

    useMemo(() => {
        setCurrentPage(1)
    }, [searchTerm])

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-8">
                <div className="space-y-4">
                    {title && (
                        <h2 className="text-3xl font-black text-primary-950 uppercase tracking-tighter font-serif leading-none">
                            {title.split(' ').map((word, i) => (
                                <span key={i} className={i % 2 !== 0 ? "text-neutral-200 italic font-medium ml-2" : ""}>{word} </span>
                            ))}
                        </h2>
                    )}
                </div>
                <div className="flex items-center gap-4 w-full sm:w-auto">
                    <div className="relative w-full sm:w-80 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary-200 group-focus-within:text-primary-600 transition-colors" />
                        <RegistryInput
                            placeholder={searchPlaceholder}
                            className="pl-12"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    {action}
                </div>
            </div>

            <div className="rounded-[2.5rem] border border-primary-50 bg-white/50 backdrop-blur-sm overflow-hidden shadow-2xl shadow-primary-900/5 relative">
                {/* Decorative background element */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-full blur-[100px] -mr-32 -mt-32 opacity-20 pointer-events-none"></div>

                <div className="overflow-x-auto relative z-10">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-primary-50/50 border-b border-primary-50 text-primary-400 font-bold uppercase tracking-[0.2em] text-[10px]">
                            <tr>
                                {columns.map((col, i) => (
                                    <th key={i} className={cn("px-8 py-6", col.className)}>
                                        {col.header}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-primary-50">
                            {currentData.length > 0 ? (
                                currentData.map((row) => (
                                    <tr key={row.id} className="hover:bg-primary-50/30 transition-all duration-300 group">
                                        {columns.map((col, i) => (
                                            <td key={i} className={cn("px-8 py-5 align-middle text-primary-900 group-hover:text-primary-600 transition-colors", col.className)}>
                                                {col.cell ? col.cell(row) : (col.accessorKey ? String(row[col.accessorKey]) : null)}
                                            </td>
                                        ))}
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={columns.length} className="px-8 py-16 text-center text-primary-300 font-bold uppercase tracking-[0.3em] text-[10px]">
                                        No Registry Entries Found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination - Sophisticated Registry Footer */}
                <div className="flex items-center justify-between px-10 py-6 border-t border-primary-50 bg-secondary/10 relative z-10">
                    <div className="text-[10px] font-black font-mono text-primary-300 uppercase tracking-widest">
                        {filteredData.length > 0 ? `Entry ${startIndex + 1} TO ${endIndex}` : "NO ENTRIES"} • {filteredData.length} TOTAL
                    </div>
                    <div className="flex items-center gap-4">
                        <Button
                            variant="ghost"
                            size="sm"
                            disabled={currentPage <= 1}
                            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                            className="h-10 w-10 p-0 rounded-xl text-primary-400 hover:text-white hover:bg-primary-950 disabled:opacity-20 transition-all"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </Button>
                        <div className="text-[10px] font-black text-primary-950 px-3 min-w-[60px] text-center border-l border-r border-primary-50 uppercase tracking-widest">
                            PG. {currentPage} / {Math.max(1, totalPages)}
                        </div>
                        <Button
                            variant="ghost"
                            size="sm"
                            disabled={currentPage >= totalPages}
                            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                            className="h-10 w-10 p-0 rounded-xl text-primary-400 hover:text-white hover:bg-primary-950 disabled:opacity-20 transition-all"
                        >
                            <ChevronRight className="h-5 w-5" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
