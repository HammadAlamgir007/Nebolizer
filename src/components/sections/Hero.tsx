"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Button } from "../ui/button"
import { WhatsAppButton } from "../WhatsAppButton"
import { CheckCircle, ShoppingCart, Star, Shield, Zap } from "lucide-react"

export function Hero({ onOrderClick, onAddToCart }: { onOrderClick: () => void, onAddToCart: () => void }) {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-50 py-12 md:py-20 lg:py-28">
            {/* Decorative background elements */}
            <div className="absolute top-20 right-10 w-72 h-72 bg-medical/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl"></div>

            <div className="container px-4 md:px-6 relative z-10">
                <div className="grid gap-8 lg:grid-cols-2 lg:gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col justify-center space-y-6"
                    >
                        {/* Trust Badge */}
                        <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full w-fit text-sm font-medium border border-green-200">
                            <Shield className="h-4 w-4" />
                            <span>Certified Medical Device</span>
                        </div>

                        <div className="space-y-4">
                            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl xl:text-6xl/none text-gray-900 leading-tight">
                                Breathe Freely <span className="text-medical">Anywhere</span>, Anytime
                            </h1>
                            <p className="max-w-[600px] text-gray-600 md:text-xl leading-relaxed">
                                Experience the freedom of portable respiratory care. Our advanced mesh nebulizer delivers professional-grade treatment in a pocket-sized device.
                            </p>
                        </div>

                        {/* Key Features with Icons */}
                        <div className="grid grid-cols-2 gap-3 py-2">
                            {[
                                { icon: Zap, text: "Silent Mesh Technology" },
                                { icon: CheckCircle, text: "USB Rechargeable" },
                                { icon: Shield, text: "1-Year Warranty" },
                                { icon: Star, text: "Medical Grade" }
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-2 text-sm">
                                    <div className="bg-medical/10 p-1.5 rounded-full">
                                        <item.icon className="h-4 w-4 text-medical" />
                                    </div>
                                    <span className="font-medium text-gray-700">{item.text}</span>
                                </div>
                            ))}
                        </div>

                        {/* Price and CTA */}
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100">
                            <div className="flex items-baseline gap-2 mb-4">
                                <span className="text-4xl font-bold text-gray-900">Rs. 1,600</span>
                                <span className="text-lg text-gray-500 line-through">Rs. 2,500</span>
                                <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">36% OFF</span>
                            </div>

                            <div className="flex flex-col gap-3 sm:flex-row">
                                <Button
                                    size="xl"
                                    onClick={onOrderClick}
                                    className="bg-alert hover:bg-alert-dark text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all flex-1"
                                >
                                    Buy Now - COD Available
                                </Button>

                                <Button
                                    size="xl"
                                    variant="outline"
                                    onClick={onAddToCart}
                                    className="border-2 border-medical text-medical hover:bg-blue-50 text-lg font-bold gap-2"
                                >
                                    <ShoppingCart className="h-5 w-5" />
                                    Add to Cart
                                </Button>
                            </div>

                            <WhatsAppButton className="w-full mt-3 h-12 text-base" />
                        </div>

                        <div className="flex items-center gap-6 text-sm text-gray-500">
                            <div className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                <span>Free Shipping</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                <span>Cash on Delivery</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                <span>Easy Returns</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="mx-auto lg:order-last w-full max-w-[550px]"
                    >
                        <div className="relative aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-blue-100 to-white shadow-2xl border-8 border-white">
                            <Image
                                src="/images/12.jpeg"
                                alt="Portable Nebulizer - Professional Medical Device"
                                fill
                                className="object-cover hover:scale-105 transition-transform duration-700"
                                priority
                            />
                            {/* Floating badge */}
                            <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                                <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                                    ))}
                                    <span className="ml-2 font-bold text-sm">4.9/5</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
