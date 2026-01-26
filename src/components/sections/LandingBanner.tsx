"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export function LandingBanner({ onOrderClick }: { onOrderClick: () => void }) {
    return (
        <section className="relative w-full overflow-hidden bg-cyan-400">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="relative w-full cursor-pointer"
                onClick={onOrderClick}
            >
                {/* Banner Image Container - Clickable */}
                <div className="relative w-full aspect-[1024/512]">
                    <Image
                        src="/nebulizer-banner.png"
                        alt="Breathe Better. Anytime, Anywhere - Mesh Nebulizer"
                        fill
                        className="object-contain"
                        priority
                        quality={100}
                        unoptimized
                        style={{ imageRendering: 'crisp-edges' }}
                    />
                </div>
            </motion.div>
        </section>
    )
}
