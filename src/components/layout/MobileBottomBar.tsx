import { Phone, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/Button"

export function MobileBottomBar() {
    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-neutral-900/90 backdrop-blur-lg border-t border-white/10 p-4 safe-area-bottom">
            <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="w-full h-12 rounded-xl border-white/20 text-white hover:bg-white/10" asChild>
                    <a href="https://wa.me/233243508690">
                        <MessageCircle className="mr-2 h-4 w-4" />
                        WhatsApp
                    </a>
                </Button>
                <Button className="w-full h-12 rounded-xl bg-white text-black hover:bg-neutral-200 border-0 font-bold" asChild>
                    <a href="tel:0243508690">
                        <Phone className="mr-2 h-4 w-4" />
                        Call Now
                    </a>
                </Button>
            </div>
        </div>
    )
}
