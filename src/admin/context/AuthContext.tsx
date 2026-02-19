import { createContext, useContext, useState, useEffect, ReactNode } from "react"

export type UserRole = "admin" | "staff"

export interface User {
    id: string
    username: string
    email: string
    role: UserRole
}

interface AuthContextType {
    user: User | null
    isAuthenticated: boolean
    isLoading: boolean
    login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
    logout: () => void
    hasPermission: (resource: string, action?: "view" | "add" | "edit" | "delete") => boolean
}

// Hardcoded accounts for demo
const ACCOUNTS: { email: string; password: string; user: User }[] = [
    {
        email: "admin@asmpharmacy.com",
        password: "admin123",
        user: {
            id: "admin-001",
            username: "Admin",
            email: "admin@asmpharmacy.com",
            role: "admin",
        }
    },
    {
        email: "staff@asmpharmacy.com",
        password: "staff123",
        user: {
            id: "staff-001",
            username: "Staff",
            email: "staff@asmpharmacy.com",
            role: "staff",
        }
    },
]

const AUTH_STORAGE_KEY = "asm_auth_user"

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    // Restore session from localStorage on mount
    useEffect(() => {
        try {
            const stored = localStorage.getItem(AUTH_STORAGE_KEY)
            if (stored) {
                const parsed = JSON.parse(stored) as User
                // Validate it's still a known account
                if (parsed && parsed.id && parsed.role) {
                    setUser(parsed)
                }
            }
        } catch {
            localStorage.removeItem(AUTH_STORAGE_KEY)
        }
        setIsLoading(false)
    }, [])

    const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
        setIsLoading(true)

        // Simulate network delay for realistic UX
        await new Promise(resolve => setTimeout(resolve, 600))

        const account = ACCOUNTS.find(
            a => a.email.toLowerCase() === email.toLowerCase() && a.password === password
        )

        if (!account) {
            setIsLoading(false)
            return { success: false, error: "Invalid email or password" }
        }

        setUser(account.user)
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(account.user))
        setIsLoading(false)
        return { success: true }
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem(AUTH_STORAGE_KEY)
        window.location.href = "/"
    }

    const hasPermission = (resource: string, action: "view" | "add" | "edit" | "delete" = "view"): boolean => {
        if (!user) return false
        if (user.role === "admin") return true

        const staffPermissions: Record<string, string[]> = {
            "dashboard": ["view"],
            "refills": ["view", "add", "edit", "delete"],
            "products": ["view", "edit", "delete"],
            "services": [],
            "articles": [],
            "staff": [],
            "settings": [],
            "queries": ["view", "edit"]
        }

        const allowed = staffPermissions[resource] || []
        return allowed.includes(action)
    }

    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated: !!user,
            isLoading,
            login,
            logout,
            hasPermission,
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider")
    }
    return context
}
