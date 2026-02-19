import { BrowserRouter, Routes, Route } from "react-router-dom"
import { lazy, Suspense } from "react"
import ScrollToTop from "@/components/shared/ScrollToTop"
import { Layout } from "@/components/layout/Layout"

// Lazy load public pages
const HomePage = lazy(() => import("@/pages/Home").then(m => ({ default: m.HomePage })))
const AboutPage = lazy(() => import("@/pages/About").then(m => ({ default: m.AboutPage })))
const ServicesPage = lazy(() => import("@/pages/Services").then(m => ({ default: m.ServicesPage })))
const ServiceDetailPage = lazy(() => import("@/pages/ServiceDetail").then(m => ({ default: m.ServiceDetailPage })))
const HealthInfoPage = lazy(() => import("@/pages/HealthInfo").then(m => ({ default: m.HealthInfoPage })))
const ArticlePage = lazy(() => import("@/pages/Article").then(m => ({ default: m.ArticlePage })))
const RefillPage = lazy(() => import("@/pages/Refill").then(m => ({ default: m.RefillPage })))
const AskPharmacistPage = lazy(() => import("@/pages/AskPharmacist").then(m => ({ default: m.AskPharmacistPage })))
const FindProductPage = lazy(() => import("@/pages/FindProduct").then(m => ({ default: m.FindProductPage })))
const ContactPage = lazy(() => import("@/pages/Contact").then(m => ({ default: m.ContactPage })))
const LocationPage = lazy(() => import("@/pages/Location").then(m => ({ default: m.LocationPage })))
const TestimonialsPage = lazy(() => import("@/pages/Testimonials").then(m => ({ default: m.TestimonialsPage })))
const CareersPage = lazy(() => import("@/pages/Careers").then(m => ({ default: m.CareersPage })))
const LegalPage = lazy(() => import("@/pages/Legal").then(m => ({ default: m.LegalPage })))

// Lazy load admin pages
const Login = lazy(() => import("@/admin/pages/Login").then(m => ({ default: m.Login })))
const AdminLayout = lazy(() => import("@/admin/layouts/AdminLayout").then(m => ({ default: m.AdminLayout })))
const AdminDashboard = lazy(() => import("@/admin/pages/Dashboard").then(m => ({ default: m.AdminDashboard })))
const RefillManager = lazy(() => import("@/admin/pages/RefillManager").then(m => ({ default: m.RefillManager })))
const ProductManager = lazy(() => import("@/admin/pages/ProductManager").then(m => ({ default: m.ProductManager })))
const ServiceManager = lazy(() => import("@/admin/pages/ServiceManager").then(m => ({ default: m.ServiceManager })))
const ArticleManager = lazy(() => import("@/admin/pages/ArticleManager").then(m => ({ default: m.ArticleManager })))
const StaffManager = lazy(() => import("@/admin/pages/StaffManager").then(m => ({ default: m.StaffManager })))
const Settings = lazy(() => import("@/admin/pages/Settings").then(m => ({ default: m.Settings })))

import { AdminProvider } from "@/admin/context/AdminContext"
import { AuthProvider } from "@/admin/context/AuthContext"
import { ProtectedRoute } from "@/admin/components/ProtectedRoute"

// Loading component for Suspense
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
  </div>
)

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <ScrollToTop />
                <Suspense fallback={<PageLoader />}>
                    <Routes>
                        {/* Public Routes */}
                        <Route path="/" element={<Layout />}>
                            <Route index element={<HomePage />} />
                            <Route path="about" element={<AboutPage />} />
                            <Route path="services" element={<ServicesPage />} />
                            <Route path="services/:id" element={<ServiceDetailPage />} />
                            <Route path="health-info" element={<HealthInfoPage />} />
                            <Route path="health-info/:slug" element={<ArticlePage />} />
                            <Route path="refill" element={<RefillPage />} />
                            <Route path="ask" element={<AskPharmacistPage />} />
                            <Route path="find-product" element={<FindProductPage />} />
                            <Route path="contact" element={<ContactPage />} />
                            <Route path="locations" element={<LocationPage />} />
                            <Route path="testimonials" element={<TestimonialsPage />} />
                            <Route path="careers" element={<CareersPage />} />
                            <Route path="legal" element={<LegalPage />} />
                        </Route>

                        {/* Admin Login (Public) */}
                        <Route path="/asm-secure-portal/login" element={<Login />} />

                        {/* Admin Routes (Protected) */}
                        <Route path="/asm-secure-portal" element={
                            <ProtectedRoute>
                                <AdminProvider>
                                    <AdminLayout />
                                </AdminProvider>
                            </ProtectedRoute>
                        }>
                            <Route index element={<AdminDashboard />} />
                            <Route path="refills" element={<RefillManager />} />
                            <Route path="products" element={<ProductManager />} />
                            <Route path="services" element={
                                <ProtectedRoute resource="services">
                                    <ServiceManager />
                                </ProtectedRoute>
                            } />
                            <Route path="articles" element={
                                <ProtectedRoute resource="articles">
                                    <ArticleManager />
                                </ProtectedRoute>
                            } />
                            <Route path="staff" element={
                                <ProtectedRoute resource="staff">
                                    <StaffManager />
                                </ProtectedRoute>
                            } />
                            <Route path="settings" element={
                                <ProtectedRoute requiredRole="admin">
                                    <Settings />
                                </ProtectedRoute>
                            } />
                        </Route>
                    </Routes>
                </Suspense>
            </AuthProvider>
        </BrowserRouter>
    )
}

export default App
