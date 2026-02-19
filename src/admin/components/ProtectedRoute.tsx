import { Navigate, useLocation } from "react-router-dom"
import { useAuth, UserRole } from "../context/AuthContext"
import { ReactNode } from "react"

interface ProtectedRouteProps {
    children: ReactNode
    requiredRole?: UserRole
    resource?: string
    action?: string // Added action prop
}

// AccessDenied component definition (moved from original JSX)
const AccessDenied = ({ message, details, type }: { message?: string, details?: string, type?: 'role' | 'permission' }) => {
    const icon = type === 'role' ? (
        <svg className="h-10 w-10 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
    ) : (
        <svg className="h-10 w-10 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
    );

    const bgColor = type === 'role' ? 'bg-red-100' : 'bg-yellow-100';
    const title = message || (type === 'role' ? 'Access Denied' : 'Restricted Access');
    const defaultDetails = type === 'role' ?
        "You don't have permission to access this resource." :
        "Your account doesn't have permission to view this page. Please contact an administrator if you need access.";

    return (
        <div className="min-h-screen flex items-center justify-center bg-neutral-50">
            <div className="text-center max-w-md p-8">
                <div className={`h-20 w-20 ${bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    {icon}
                </div>
                <h2 className="text-2xl font-bold text-neutral-900 mb-2">{title}</h2>
                <p className="text-neutral-600 mb-6">
                    {details || defaultDetails}
                </p>
                <a
                    href="/asm-secure-portal"
                    className="inline-block px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                    Go to Dashboard
                </a>
            </div>
        </div>
    );
};


export const ProtectedRoute = ({
    children,
    requiredRole,
    resource,
    action = "view" // Default action to "view"
}: ProtectedRouteProps) => {
    const { user, isLoading, hasPermission } = useAuth() // Removed isAuthenticated
    const location = useLocation()

    // Loading state
    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-neutral-50">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
            </div>
        )
    }

    // Not authenticated - redirect to login
    if (!user) { // Changed from !isAuthenticated to !user
        return <Navigate to="/asm-secure-portal/login" state={{ from: location.pathname }} replace /> // Changed state.from
    }

    // Check specific role requirement
    if (requiredRole && user.role !== requiredRole) {
        return <AccessDenied
            type="role"
            details={`This page requires ${requiredRole} role.`}
        />
    }

    // Check resource-level permission
    if (resource && !hasPermission(resource, action as any)) {
        return <AccessDenied
            type="permission"
        />
    }

    return <>{children}</>
}
