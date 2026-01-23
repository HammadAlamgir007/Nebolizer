"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export function FloatingWhatsApp() {
    const phoneNumber = "923390789804"
    const message = "Hello! I want to order the Portable Nebulizer. Price: Rs. 1600. Please confirm my details."
    const encodedMessage = encodeURIComponent(message)
    const href = `https://wa.me/${phoneNumber}?text=${encodedMessage}`

    return (
        <motion.a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 rounded-full shadow-2xl hover:shadow-3xl transition-all"
            aria-label="Chat on WhatsApp"
        >
            <Image
                src="/whatsapp-icon.jpg"
                alt="WhatsApp"
                width={64}
                height={64}
                className="rounded-full"
            />

            {/* Pulse animation */}
            <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping"></span>
        </motion.a>
    )
}
