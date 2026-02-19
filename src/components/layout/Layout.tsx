import { Outlet } from "react-router-dom"
import { Header } from "./Header"
import { Footer } from "./Footer"
import { MobileBottomBar } from "./MobileBottomBar"

import { FloatingButton } from "./FloatingButton"

export function Layout() {
    return (
        <div className="min-h-screen flex flex-col font-sans transition-colors duration-500 selection:bg-primary-200 selection:text-primary-900">
            <Header />
            <main className="flex-grow">
                <Outlet />
            </main>
            <FloatingButton />
            <Footer />
            <MobileBottomBar />
        </div>
    )
}
