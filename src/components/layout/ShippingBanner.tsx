"use client"

import { Truck } from "lucide-react"
import { motion } from "framer-motion"

export function ShippingBanner() {
    return (
        <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-gradient-to-r from-medical to-blue-600 text-white py-2 text-center text-sm font-medium"
        >
            <div className="container flex items-center justify-center gap-2">
                <Truck className="h-4 w-4" />
                <span>FREE SHIPPING ALL OVER PAKISTAN 🇵🇰</span>
            </div>
        </motion.div>
    )
}
