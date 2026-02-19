import { NavLink } from "react-router-dom"
import { LayoutDashboard, Pill, Package, Briefcase, FileText, Users, Settings as SettingsIcon, LogOut, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"
// @ts-ignore
import logo from "@/assets/logo.svg"
import { useAuth } from "../context/AuthContext"

export function AdminSidebar() {
    const { user, logout } = useAuth()

    const navItems = [
        { name: "Dashboard", path: "/asm-secure-portal", icon: LayoutDashboard, end: true },
        { name: "Refill Requests", path: "/asm-secure-portal/refills", icon: Pill },
        { name: "Products", path: "/asm-secure-portal/products", icon: Package },
        { name: "Services", path: "/asm-secure-portal/services", icon: Briefcase },
        { name: "Articles", path: "/asm-secure-portal/articles", icon: FileText },
        { name: "Staff Management", path: "/asm-secure-portal/staff", icon: Users },
        { name: "Customer Queries", path: "/asm-secure-portal/ask", icon: AlertCircle },
        { name: "Settings", path: "/asm-secure-portal/settings", icon: SettingsIcon },
    ]

    return (
        <aside className="hidden md:flex w-80 bg-white border-r border-primary-50 flex-col h-screen sticky top-0 z-40 shadow-[20px_0_40px_-20px_rgba(0,0,0,0.02)]">
            {/* Header / Logo - High Impact Branding */}
            <div className="h-28 flex items-center px-10 border-b border-primary-50 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-50 rounded-full blur-3xl -mr-16 -mt-16 opacity-40"></div>
                <div className="flex items-center gap-5 relative z-10 transition-transform duration-500 group-hover:translate-x-1">
                    <div className="bg-primary-600 p-2 rounded-xl h-10 w-10 flex items-center justify-center shadow-xl shadow-primary-200">
                        <img src={logo} alt="ASM" className="h-6 w-6 object-contain" />
                    </div>
                    <div>
                        <span className="block text-primary-950 font-black tracking-tighter text-2xl leading-none font-serif">ASM</span>
                        <span className="block text-primary-400 text-[10px] font-bold tracking-[0.3em] uppercase mt-2">Admin Portal</span>
                    </div>
                </div>
            </div>

            {/* Navigation - High Density Premium Pills */}
            <div className="flex-1 py-10 px-6 space-y-2 overflow-y-auto custom-scrollbar">
                <p className="px-6 text-[10px] font-black uppercase tracking-[0.4em] text-primary-200 mb-8 border-b border-primary-50 pb-4">Main Navigation</p>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.end}
                        className={({ isActive }) =>
                            cn(
                                "flex items-center gap-4 px-6 py-4 rounded-2xl text-xs font-bold transition-all duration-500 group relative overflow-hidden uppercase tracking-widest",
                                isActive
                                    ? "bg-primary-950 text-white shadow-2xl shadow-primary-950/20 scale-[1.02]"
                                    : "text-primary-300 hover:text-primary-900 hover:bg-primary-50/50"
                            )
                        }
                    >
                        {({ isActive: isLinkActive }) => (
                            <>
                                <item.icon className={cn("h-5 w-5 shrink-0 transition-transform duration-500",
                                    "group-hover:scale-110"
                                )} />
                                <span className="relative z-10">{item.name}</span>

                                {/* Hover Indicator */}
                                {!isLinkActive && (
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1/2 bg-primary-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                )}
                            </>
                        )}
                    </NavLink>
                ))}
            </div>

            {/* User Profile - High Contrast Footer */}
            <div className="p-8 border-t border-primary-50 bg-secondary/10">
                <div className="flex items-center gap-5 mb-8 px-2 group cursor-pointer">
                    <div className="h-12 w-12 rounded-2xl bg-white border border-primary-50 flex items-center justify-center text-primary-600 font-bold shadow-xl transition-all group-hover:bg-primary-600 group-hover:text-white group-hover:shadow-primary-200">
                        {user?.username?.[0]?.toUpperCase() || "A"}
                    </div>
                    <div className="overflow-hidden">
                        <p className="text-sm font-black text-primary-950 uppercase tracking-tight font-serif truncate group-hover:text-primary-600 transition-colors">{user?.username || 'Pharmacist'}</p>
                        <div className="flex items-center gap-2 mt-1">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary-500 animate-pulse"></div>
                            <p className="text-[10px] text-primary-400 font-bold uppercase tracking-widest">{user?.role || 'Authority'}</p>
                        </div>
                    </div>
                </div>

                <button
                    onClick={logout}
                    className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl border border-primary-50 bg-white text-primary-900 hover:bg-red-500 hover:text-white hover:border-red-500 transition-all text-[10px] font-black uppercase tracking-[0.2em] shadow-sm hover:shadow-2xl hover:shadow-red-200"
                >
                    <LogOut className="h-4 w-4" /> Logout
                </button>
            </div>
        </aside>
    )
}
