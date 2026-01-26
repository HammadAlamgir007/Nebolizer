"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Button } from "../ui/button"
import { CheckCircle, Shield, Sparkles, Truck, Clock, Award } from "lucide-react"

export function Hero({ onOrderClick }: { onOrderClick: () => void }) {
    return (
        <section className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white py-8 md:py-16">
            <div className="container px-4 md:px-6 max-w-7xl mx-auto">
                <div className="grid gap-12 lg:grid-cols-2 items-center">
                    {/* Product Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        className="order-2 lg:order-1"
                    >
                        <div className="relative aspect-square overflow-hidden rounded-3xl bg-white shadow-2xl">
                            <Image
                                src="/images/12.jpeg"
                                alt="Portable Nebulizer - FDA Approved Medical Device"
                                fill
                                className="object-cover"
                                priority
                            />
                            {/* FDA Badge */}
                            <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                                <Shield className="h-4 w-4 text-green-600" />
                                <span className="text-sm font-bold text-gray-900">FDA Approved</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Product Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="order-1 lg:order-2 space-y-8"
                    >
                        {/* Title */}
                        <div className="space-y-3">
                            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                                Ultrasonic Portable Nebulizer
                            </h1>
                            <p className="text-lg text-gray-600">
                                Professional respiratory care in your pocket. Silent, efficient, and ready when you need it.
                            </p>
                        </div>

                        {/* Price */}
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
                            <div className="flex items-baseline gap-3 mb-2">
                                <span className="text-5xl font-bold text-gray-900">Rs. 1,800</span>
                                <span className="text-2xl text-gray-400 line-through">Rs. 2,800</span>
                            </div>
                            <div className="inline-flex items-center gap-2 bg-red-500 text-white text-sm font-bold px-4 py-1.5 rounded-full">
                                <Award className="h-4 w-4" />
                                Save 36% - Limited Time Offer
                            </div>
                        </div>

                        {/* Key Features */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {[
                                { icon: Sparkles, text: "Silent Mesh Technology" },
                                { icon: CheckCircle, text: "USB Rechargeable" },
                                { icon: Truck, text: "Free Shipping" },
                                { icon: Clock, text: "30-Day Returns" }
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-3 bg-white rounded-lg p-3 border border-gray-100">
                                    <div className="bg-medical/10 p-2 rounded-lg">
                                        <item.icon className="h-5 w-5 text-medical" />
                                    </div>
                                    <span className="font-medium text-gray-700 text-sm">{item.text}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <Button
                                size="xl"
                                onClick={onOrderClick}
                                className="w-full bg-gradient-to-r from-medical to-blue-600 hover:from-medical-dark hover:to-blue-700 text-white font-bold text-lg py-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
                            >
                                Order Now - COD
                            </Button>
                            <Button
                                size="xl"
                                onClick={() => {
                                    const message = encodeURIComponent('Hi! I want to order the Ultrasonic Portable Nebulizer (Rs. 1,800). Please confirm availability.');
                                    window.open(`https://wa.me/923390789804?text=${message}`, '_blank');
                                }}
                                className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold text-lg py-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
                            >
                                Order on WhatsApp
                            </Button>
                        </div>

                        {/* Trust Badge */}
                        <p className="text-center text-sm text-gray-500">
                            ✓ Secure Checkout • ✓ Free Delivery • ✓ 100% Authentic
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
