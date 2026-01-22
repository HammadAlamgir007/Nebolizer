"use client"

import { Activity, Battery, VolumeX, ShieldCheck, Award, Truck, Clock } from "lucide-react"
import { motion } from "framer-motion"

const features = [
    {
        icon: VolumeX,
        title: "Silent Operation",
        description: "Whisper-quiet mesh technology allows you to use it anywhere without disturbance.",
    },
    {
        icon: Activity,
        title: "Efficient Nebulization",
        description: "Creates fine mist for better absorption of medication into the lungs.",
    },
    {
        icon: Battery,
        title: "USB Rechargeable",
        description: "Long-lasting battery life. Charge it with a power bank, laptop, or adapter.",
    },
    {
        icon: ShieldCheck,
        title: "Safe & Durable",
        description: "Medical-grade materials safe for both adults and children.",
    },
]

const trustBadges = [
    {
        icon: Clock,
        title: "30-Day Money Back",
        subtitle: "Guarantee",
        description: "Not satisfied? Get a full refund within 30 days."
    },
    {
        icon: Award,
        title: "10,000+ Happy",
        subtitle: "Customers",
        description: "Trusted by thousands across Pakistan."
    },
    {
        icon: Truck,
        title: "Free Shipping",
        subtitle: "Nationwide",
        description: "Free delivery to your doorstep."
    }
]

export function Features() {
    return (
        <>
            {/* Main Features Section */}
            <section id="features" className="py-16 bg-white">
                <div className="container px-4 md:px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                            Why Choose Our Nebulizer?
                        </h2>
                        <p className="mt-4 text-lg text-gray-500">
                            Designed for modern life, engineered for health.
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="flex flex-col items-center text-center p-6 bg-blue-50/50 rounded-xl hover:shadow-lg transition-shadow"
                            >
                                <div className="mb-4 rounded-full bg-medical/10 p-4 text-medical">
                                    <feature.icon className="h-8 w-8" />
                                </div>
                                <h3 className="mb-2 text-xl font-bold text-gray-900">{feature.title}</h3>
                                <p className="text-gray-500">{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trust Badges Section */}
            <section className="py-12 bg-gradient-to-b from-blue-50 to-white">
                <div className="container px-4 md:px-6">
                    <div className="grid gap-8 md:grid-cols-3">
                        {trustBadges.map((badge, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.15 }}
                                viewport={{ once: true }}
                                className="flex flex-col items-center text-center p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all"
                            >
                                <div className="mb-4 rounded-full bg-gradient-to-br from-medical to-blue-600 p-5 text-white shadow-lg">
                                    <badge.icon className="h-8 w-8" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">{badge.title}</h3>
                                <p className="text-lg font-semibold text-medical mb-2">{badge.subtitle}</p>
                                <p className="text-sm text-gray-500">{badge.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
