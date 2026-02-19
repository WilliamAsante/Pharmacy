import { Outlet } from "react-router-dom"
import { AdminSidebar } from "../components/AdminSidebar"
import { Button } from "@/components/ui/Button"
import { Menu, Search, Bell } from "lucide-react"

export function AdminLayout() {
    return (
        <div className="min-h-screen bg-background text-foreground flex selection:bg-primary-100 selection:text-primary-900">
            <AdminSidebar />

            <main className="flex-1 flex flex-col relative overflow-hidden bg-secondary/10">
                {/* Topbar - High Impact Light Glass */}
                <header className="h-24 bg-white/70 backdrop-blur-2xl border-b border-primary-50 px-10 flex items-center justify-between sticky top-0 z-30 shadow-sm">
                    <div className="flex items-center gap-6">
                        <Button variant="ghost" size="icon" className="md:hidden text-primary-900 hover:bg-primary-50" onClick={() => { }}>
                            <Menu className="h-6 w-6" />
                        </Button>

                        {/* Search Bar - Sophisticated Clinical Search */}
                        <div className="hidden md:flex items-center gap-4 bg-primary-50 px-6 py-3 rounded-2xl border border-primary-100 w-96 group focus-within:bg-white focus-within:ring-2 focus-within:ring-primary-500/20 focus-within:border-primary-500 transition-all duration-500 shadow-inner">
                            <Search className="h-4 w-4 text-primary-300 group-focus-within:text-primary-600 transition-colors" />
                            <input
                                type="text"
                                placeholder="Scan Registry..."
                                className="bg-transparent border-none outline-none text-sm text-primary-950 placeholder-primary-200 w-full font-medium"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-8">
                        {/* Notifications */}
                        <button className="relative p-2.5 text-primary-300 hover:text-primary-600 transition-all hover:bg-primary-50 rounded-xl group border border-transparent hover:border-primary-50">
                            <Bell className="h-5 w-5" />
                            <span className="absolute top-2 right-2 h-2.5 w-2.5 rounded-full bg-primary-500 border-2 border-white ring-4 ring-primary-500/10 animate-pulse"></span>
                        </button>

                        <div className="h-10 w-px bg-primary-50"></div>

                        {/* User Profile */}
                        <div className="flex items-center gap-5 group cursor-pointer">
                            <div className="text-right hidden sm:block">
                                <p className="text-[10px] text-primary-400 uppercase tracking-[0.3em] font-bold mb-1">Operational Authority</p>
                                <p className="text-sm font-black text-primary-950 leading-none font-serif uppercase tracking-tight">Lead Administrator</p>
                            </div>
                            <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 border-2 border-white shadow-2xl shadow-primary-200 group-hover:rotate-12 transition-transform duration-500 relative flex items-center justify-center text-white font-black text-xs">
                                AD
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content Area */}
                <div className="p-10 lg:p-16 w-full max-w-[1800px] mx-auto animate-in fade-in slide-in-from-bottom-6 duration-1000">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}
