import { createContext, useContext, ReactNode } from "react"
import {
    type Product,
    type Article,
    type RefillRequest,
    type Staff,
    type Service,
} from "@/lib/dataStore"
import {
    useProducts,
    useArticles,
    useRefillRequests,
    useStaff,
    useServices,
} from "@/lib/dataHooks"

interface AdminContextType {
    products: Product[]
    setProducts: (products: Product[]) => void
    requests: RefillRequest[]
    setRequests: (requests: RefillRequest[]) => void
    articles: Article[]
    setArticles: (articles: Article[]) => void
    staff: Staff[]
    setStaff: (staff: Staff[]) => void
    services: Service[]
    setServices: (services: Service[]) => void
}

const AdminContext = createContext<AdminContextType | undefined>(undefined)

export function AdminProvider({ children }: { children: ReactNode }) {
    const { data: productsData, refetch: refetchProducts } = useProducts()
    const { data: requestsData, refetch: refetchRequests } = useRefillRequests()
    const { data: articlesData, refetch: refetchArticles } = useArticles()
    const { data: staffData, refetch: refetchStaff } = useStaff()
    const { data: servicesData, refetch: refetchServices } = useServices()

    return (
        <AdminContext.Provider value={{
            products: productsData || [],
            setProducts: () => refetchProducts(),
            requests: requestsData || [],
            setRequests: () => refetchRequests(),
            articles: articlesData || [],
            setArticles: () => refetchArticles(),
            staff: staffData || [],
            setStaff: () => refetchStaff(),
            services: servicesData || [],
            setServices: () => refetchServices()
        }}>
            {children}
        </AdminContext.Provider>
    )
}

export function useAdmin() {
    const context = useContext(AdminContext)
    if (context === undefined) {
        throw new Error("useAdmin must be used within an AdminProvider")
    }
    return context
}
