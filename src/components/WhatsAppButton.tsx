import { MessageCircle } from "lucide-react"
import { Button } from "./ui/button"

// Logic from PRD
export function WhatsAppButton({
    phoneNumber = "923150789804",
    message = "Hello! I want to order the Portable Nebulizer Kit. Price: Rs. 1600. Please confirm my details.",
    className
}: { phoneNumber?: string, message?: string, className?: string }) {

    const encodedMessage = encodeURIComponent(message)
    const href = `https://wa.me/${phoneNumber}?text=${encodedMessage}`

    return (
        <Button
            asChild
            className={`bg-green-500 hover:bg-green-600 text-white font-bold gap-2 ${className}`}
        >
            <a href={href} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-5 w-5" />
                Order on WhatsApp
            </a>
        </Button>
    )
}
