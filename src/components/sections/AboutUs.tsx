"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export function AboutUs() {
    return (
        <section id="about" className="py-16 bg-white overflow-hidden">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col md:flex-row items-center gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="md:w-1/2"
                    >
                        <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl">
                            {/* Using one of the uploaded images */}
                            <Image
                                src="/images/3.jpeg"
                                alt="About NebulizerPro"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="md:w-1/2 space-y-6"
                    >
                        <h2 className="text-3xl font-bold text-gray-900">About NebulizerPro</h2>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            At NebulizerPro, we believe that respiratory health shouldn't tie you down.
                            Our mission is to provide medical-grade, accessible, and portable solutions for asthma and respiratory relief.
                        </p>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            Founded by health experts, we understand the need for silence, efficiency, and reliability.
                            Our latest portable mesh nebulizer is the result of years of research, designed to fit into your pocket
                            and your lifestyle.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
