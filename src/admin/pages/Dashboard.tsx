import { Pill, ShoppingBag, FileText, Clock, Plus, ArrowUpRight, TrendingUp, Users } from "lucide-react"
import { useAdmin } from "../context/AdminContext"
import { cn } from "@/lib/utils"
import { Link } from "react-router-dom"

export function AdminDashboard() {
    const { requests, products, articles, staff } = useAdmin()

    const pendingCount = requests.filter(r => r.status === "Pending").length
    const recentRequests = requests.slice(0, 5)

    // Stats
    const activeProductsCount = products.length
    const productCategories = new Set(products.map(p => p.category)).size
    const publishedArticlesCount = articles.filter(a => a.status === "Published").length
    const activeStaffCount = staff.length

    const StatCard = ({ title, value, sub, icon: Icon, color, bg }: any) => (
        <div className="group relative bg-white border border-primary-50 rounded-[2.5rem] p-10 overflow-hidden transition-all hover:border-primary-200 hover:shadow-[0_32px_64px_-12px_rgba(0,0,0,0.06)] scale-100 hover:scale-[1.02] duration-700">
            <div className={cn("absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-100 transition-all duration-1000 transform group-hover:-translate-x-2 group-hover:translate-y-2", color)}>
                <Icon className="h-12 w-12" />
            </div>
            <div className="relative z-10 space-y-4">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-300 group-hover:text-primary-600 transition-colors duration-700">{title}</span>
                <div className="text-6xl font-black text-primary-950 tracking-tighter font-serif leading-none">{value}</div>
                <div className="flex items-center gap-2">
                    <div className={cn("h-1.5 w-1.5 rounded-full", bg)}></div>
                    <p className="text-xs text-primary-400 font-bold uppercase tracking-widest">{sub}</p>
                </div>
            </div>
            {/* Soft Glow */}
            <div className={cn("absolute -bottom-12 -right-12 w-48 h-48 rounded-full blur-[80px] opacity-0 group-hover:opacity-40 transition-opacity duration-1000", bg)}></div>
        </div>
    )

    return (
        <div className="space-y-16 animate-in fade-in duration-1000">
            <div className="flex flex-col md:flex-row justify-between items-end gap-10 border-b border-primary-50 pb-12">
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <span className="h-px w-10 bg-primary-600"></span>
                        <span className="text-primary-600 font-bold tracking-[0.4em] uppercase text-[10px]">Dashboard Overview</span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-primary-950 font-serif leading-none uppercase">
                        Admin <br /> <span className="text-neutral-200 italic font-medium">Portal.</span>
                    </h1>
                </div>
                <div className="flex gap-4">
                    <Link to="/asm-secure-portal/refills" className="bg-primary-950 hover:bg-primary-800 text-white px-10 h-16 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-3 transition-all hover:scale-105 shadow-2xl shadow-primary-900/20 active:scale-95">
                        <Pill className="h-5 w-5" /> Manage Refills
                    </Link>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="Pending Refills"
                    value={pendingCount}
                    sub="Action Required"
                    icon={Pill}
                    color="text-amber-500"
                    bg="bg-amber-500"
                />
                <StatCard
                    title="Asset Registry"
                    value={activeProductsCount}
                    sub={`${productCategories} Active Sectors`}
                    icon={ShoppingBag}
                    color="text-primary-600"
                    bg="bg-primary-600"
                />
                <StatCard
                    title="Blog Articles"
                    value={publishedArticlesCount}
                    sub="Published Items"
                    icon={FileText}
                    color="text-sky-500"
                    bg="bg-sky-500"
                />
                <StatCard
                    title="Operational Force"
                    value={activeStaffCount}
                    sub="Verified Staff"
                    icon={Users}
                    color="text-indigo-600"
                    bg="bg-indigo-600"
                />
            </div>

            <div className="grid lg:grid-cols-3 gap-12">
                {/* Recent Refills Feed */}
                <div className="lg:col-span-2 bg-white border border-primary-50 rounded-[3rem] p-12 relative overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-primary-900/5 transition-all duration-1000">
                    <div className="flex justify-between items-center mb-12">
                        <div className="space-y-2">
                            <span className="text-primary-600 font-bold tracking-[0.3em] uppercase text-[10px] block">Recent Activity</span>
                            <h2 className="text-4xl font-black text-primary-950 uppercase tracking-tighter font-serif">Recent <span className="text-neutral-300 italic font-medium">Refills.</span></h2>
                        </div>
                        <Link to="/asm-secure-portal/refills" className="text-[10px] font-black uppercase tracking-[0.3em] text-primary-400 hover:text-primary-950 transition-all border-b border-primary-50 hover:border-primary-950 pb-2">View All</Link>
                    </div>

                    <div className="space-y-2">
                        {recentRequests.map((request: any) => (
                            <div key={request.id} className="group flex items-center justify-between p-6 rounded-[2rem] hover:bg-secondary/20 transition-all duration-500 border border-transparent hover:border-primary-50">
                                <div className="flex items-center gap-8">
                                    <div className="h-16 w-16 rounded-[1.2rem] bg-secondary border border-primary-50 flex items-center justify-center text-primary-800 font-black text-xl font-serif uppercase group-hover:bg-primary-950 group-hover:text-white group-hover:border-primary-950 transition-all duration-700">
                                        {(request.guest_name || 'G').substring(0, 1)}
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xl font-black text-primary-950 leading-none group-hover:text-primary-600 transition-colors font-serif uppercase tracking-tight">{request.guest_name || 'Anonymous Patient'}</p>
                                        <div className="flex items-center gap-4 text-xs font-bold text-primary-300 uppercase tracking-widest">
                                            <span>{request.medication_name}</span>
                                            <span className="block w-1 h-1 rounded-full bg-primary-100"></span>
                                            <span className="flex items-center font-mono">
                                                <Clock className="mr-2 h-3.5 w-3.5" /> {new Date(request.created_at).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-8">
                                    <span className={cn(
                                        "px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border transition-all duration-700",
                                        request.status === 'Pending' ? 'bg-amber-50 text-amber-600 border-amber-100 group-hover:bg-amber-500 group-hover:text-white' :
                                            request.status === 'Ready' ? 'bg-sky-50 text-sky-600 border-sky-100 group-hover:bg-sky-500 group-hover:text-white' :
                                                request.status === 'Completed' ? 'bg-primary-50 text-primary-600 border-primary-100 group-hover:bg-primary-600 group-hover:text-white' :
                                                    'bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-500 group-hover:text-white'
                                    )}>
                                        {request.status}
                                    </span>
                                    <ArrowUpRight className="h-6 w-6 text-primary-100 group-hover:text-primary-950 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-500" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions Panel */}
                <div className="space-y-8">
                    <div className="bg-primary-950 border border-primary-950 rounded-[3rem] p-12 text-white shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-[100px] -mr-32 -mt-32 transition-all duration-[2s] group-hover:scale-150"></div>
                        <h2 className="text-3xl font-black uppercase tracking-tighter font-serif mb-10 relative z-10">Quick <br /> <span className="text-primary-400 italic font-medium">Links.</span></h2>
                        <div className="grid gap-4 relative z-10">
                            {[
                                { name: "Add Product", path: "/asm-secure-portal/products", color: "bg-primary-800", icon: Plus },
                                { name: "New Article", path: "/asm-secure-portal/articles", color: "bg-primary-800", icon: FileText },
                                { name: "Add Staff", path: "/asm-secure-portal/staff", color: "bg-primary-800", icon: Users },
                            ].map((action, i) => (
                                <Link key={i} to={action.path} className="flex items-center justify-between p-6 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-white hover:text-primary-950 transition-all duration-500 group/btn">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 rounded-xl bg-white/10 group-hover/btn:bg-primary-950 group-hover/btn:text-white transition-colors">
                                            <action.icon className="h-5 w-5" />
                                        </div>
                                        <span className="text-xs font-black uppercase tracking-widest">{action.name}</span>
                                    </div>
                                    <ArrowUpRight className="h-5 w-5 opacity-20 group-hover/btn:opacity-100 transition-all" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* System Status */}
                    <div className="bg-white border border-primary-100 rounded-[3rem] p-10 relative overflow-hidden group hover:border-primary-500 transition-all duration-1000 shadow-sm hover:shadow-2xl">
                        <div className="relative z-10 space-y-6">
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-300 block">System Status</span>
                            <div className="flex items-center gap-4 mb-1">
                                <div className="h-3 w-3 rounded-full bg-primary-500 animate-pulse shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
                                <h3 className="text-4xl font-black text-primary-950 font-serif leading-none tracking-tighter uppercase">Online</h3>
                            </div>
                            <div className="flex justify-between items-end">
                                <p className="text-[10px] text-primary-300 font-mono font-bold tracking-widest uppercase">v2.4.0 • STABLE</p>
                                <TrendingUp className="h-8 w-8 text-primary-50 group-hover:text-primary-100 transition-colors" />
                            </div>
                        </div>
                        <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-primary-50 rounded-full blur-[60px] group-hover:opacity-100 transition-opacity"></div>
                    </div>
                </div>
            </div>
        </div>
    )
}
