"use client"

import { useState } from "react"
import { z } from "zod"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Loader2, Minus, Plus } from "lucide-react"

// Simple Zod schema
const orderSchema = z.object({
    name: z.string().min(3, "Name is required"),
    phone: z.string().min(10, "Valid phone number is required"),
    address: z.string().min(10, "Full address is required"),
    city: z.string().min(3, "City is required"),
})

export function OrderForm({ onSuccess }: { onSuccess: () => void }) {
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState("")
    const [quantity, setQuantity] = useState(1)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError("")
        setIsLoading(true)

        const formData = new FormData(e.currentTarget)
        const data = {
            name: formData.get("name") as string,
            phone: formData.get("phone") as string,
            address: formData.get("address") as string,
            city: formData.get("city") as string,
            productQty: quantity,
            source: "Web"
        }

        // Client Validation
        const result = orderSchema.safeParse(data)
        if (!result.success) {
            setError(result.error.issues[0].message)
            setIsLoading(false)
            return
        }


        try {
            const res = await fetch("/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            })

            const responseData = await res.json()

            if (!res.ok) {
                console.error("API Error:", responseData)
                throw new Error(responseData.error || "Failed to place order")
            }

            // Send WhatsApp confirmation with order details
            const totalPrice = quantity * 1800
            const whatsappMessage = encodeURIComponent(
                `✅ ORDER CONFIRMATION\n\n` +
                `Thank you ${data.name}!\n\n` +
                `📦 Order Details:\n` +
                `• Product: Ultrasonic Portable Nebulizer\n` +
                `• Quantity: ${quantity}\n` +
                `• Price: Rs. ${totalPrice.toLocaleString()}\n` +
                `• Payment: Cash on Delivery\n\n` +
                `📍 Delivery Address:\n` +
                `${data.address}, ${data.city}\n\n` +
                `📞 Contact: ${data.phone}\n\n` +
                `We will call you shortly to confirm your order. Thank you for choosing ARSAQ!`
            )

            // Open WhatsApp with confirmation message
            window.open(`https://wa.me/${data.phone.replace(/\D/g, '')}?text=${whatsappMessage}`, '_blank')

            onSuccess()
        } catch (err: any) {
            console.error("Order submission error:", err)
            setError(err.message || "Something went wrong. Please try again or order on WhatsApp.")
        } finally {
            setIsLoading(false)
        }
    }

    const incrementQuantity = () => setQuantity(prev => Math.min(prev + 1, 10))
    const decrementQuantity = () => setQuantity(prev => Math.max(prev - 1, 1))

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
                <label className="text-sm font-medium">Full Name</label>
                <Input name="name" placeholder="Ali Khan" required />
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">WhatsApp Number</label>
                <Input name="phone" placeholder="03001234567" type="tel" required />
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">City</label>
                <Input name="city" placeholder="Lahore" required />
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Full Address</label>
                <Input name="address" placeholder="House #, Street, Area" required />
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Quantity</label>
                <div className="flex items-center gap-3">
                    <Button
                        type="button"
                        onClick={decrementQuantity}
                        disabled={quantity <= 1}
                        className="h-10 w-10 p-0 bg-gray-200 hover:bg-gray-300 text-gray-700"
                    >
                        <Minus className="h-4 w-4" />
                    </Button>
                    <div className="flex-1 text-center">
                        <span className="text-2xl font-bold text-gray-900">{quantity}</span>
                    </div>
                    <Button
                        type="button"
                        onClick={incrementQuantity}
                        disabled={quantity >= 10}
                        className="h-10 w-10 p-0 bg-medical hover:bg-medical-dark text-white"
                    >
                        <Plus className="h-4 w-4" />
                    </Button>
                </div>
                <p className="text-xs text-gray-500 text-center">
                    Total: Rs. {(quantity * 1800).toLocaleString()}
                </p>
            </div>

            {error && <p className="text-sm text-red-500">{error}</p>}

            <Button type="submit" className="w-full bg-alert hover:bg-alert-dark font-bold text-lg" disabled={isLoading}>
                {isLoading ? <Loader2 className="animate-spin mr-2 h-5 w-5" /> : null}
                Confirm Order - COD
            </Button>

            <p className="text-xs text-center text-gray-500">
                We will call you to confirm before shipping.
            </p>
        </form>
    )
}
