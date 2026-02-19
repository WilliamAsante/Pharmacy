import { Search } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"

export function RefillInstructions() {
    return (
        <div className="space-y-8">
            <div className="bg-primary-50 rounded-3xl p-8">
                <h3 className="text-xl font-bold text-neutral-main mb-4">How It Works</h3>
                <ol className="space-y-4 list-decimal list-inside text-neutral-700">
                    <li className="font-medium">Fill out the form with your personal and medication details.</li>
                    <li className="font-medium">Upload a clear photo of your prescription if available.</li>
                    <li className="font-medium">Choose a convenient pickup time.</li>
                    <li className="font-medium">Wait for confirmation via SMS or Email.</li>
                    <li className="font-medium">Pick up your medication at the pharmacy.</li>
                </ol>
            </div>

            <Card className="border-neutral-200">
                <CardHeader>
                    <CardTitle className="text-lg">Check Order Status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Order ID</label>
                        <Input placeholder="e.g. REF-12345" />
                    </div>
                    <Button variant="outline" className="w-full">
                        <Search className="mr-2 h-4 w-4" /> Check Status
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}
