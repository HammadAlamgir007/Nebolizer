import { Button } from "../ui/button"
import { WhatsAppButton } from "../WhatsAppButton"

export function StickyMobileFooter({ onOrderClick }: { onOrderClick: () => void }) {
    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 flex h-16 border-t bg-white p-2 shadow-inner md:hidden gap-2">
            <Button onClick={onOrderClick} className="flex-1 bg-alert hover:bg-alert-dark text-white font-bold">
                Buy Now
            </Button>
            <WhatsAppButton className="flex-1" />
        </div>
    )
}
