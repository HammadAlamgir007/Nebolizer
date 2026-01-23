"use client"

import { Activity, Battery, VolumeX, ShieldCheck, Zap, Heart } from "lucide-react"
import { motion } from "framer-motion"

const features = [
    {
        icon: VolumeX,
        title: "Silent Operation",
        description: "Whisper-quiet mesh technology for discreet use anywhere.",
    },
    {
        icon: Zap,
        title: "Fast & Efficient",
        description: "Advanced nebulization for quick medication delivery.",
    },
    {
        icon: Battery,
        title: "Long Battery Life",
        description: "USB rechargeable with extended usage time.",
    },
    {
        icon: Heart,
        title: "Medical Grade",
        description: "Safe and effective for all age groups.",
    },
]

export function Features() {
    return (
        <section id="features" className="py-16 bg-white">
            <div className="container px-4 md:px-6 max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Why Choose Our Nebulizer?
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Designed for modern life, engineered for your health and comfort.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-2xl border border-blue-100 hover:shadow-lg transition-all"
                        >
                            <div className="mb-4 inline-flex rounded-xl bg-medical/10 p-3 text-medical">
                                <feature.icon className="h-7 w-7" />
                            </div>
                            <h3 className="mb-2 text-xl font-bold text-gray-900">{feature.title}</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
