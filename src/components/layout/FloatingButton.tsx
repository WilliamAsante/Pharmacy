import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Link } from "react-router-dom"

export function FloatingButton() {
    return (
        <div className="fixed bottom-24 right-4 md:bottom-8 md:right-8 z-40">
            <Button
                asChild
                className="rounded-full shadow-2xl shadow-primary-500/40 h-14 pl-4 pr-6 text-base bg-primary-600 text-white hover:bg-primary-500 hover:scale-105 transition-all duration-300 border-2 border-primary-400/20"
            >
                <Link to="/ask" className="flex items-center font-bold tracking-wide">
                    <div className="bg-white/20 p-2 rounded-full mr-3 backdrop-blur-sm">
                        <MessageCircle className="h-5 w-5" />
                    </div>
                    <span className="hidden md:inline">Ask Pharmacist</span>
                    <span className="md:hidden">Ask</span>
                </Link>
            </Button>
        </div>
    )
}
