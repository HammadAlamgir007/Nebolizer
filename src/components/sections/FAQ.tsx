"use client"

import { useState } from "react"
import { ChevronDown, HelpCircle } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const faqs = [
    {
        question: "Is this nebulizer suitable for children?",
        answer: "Yes, our nebulizer is safe for all ages. It comes with both adult and child masks for comfortable use."
    },
    {
        question: "How long does the battery last?",
        answer: "The rechargeable battery lasts 1-2 hours per charge, which is sufficient for multiple treatments."
    },
    {
        question: "Is it really silent?",
        answer: "Yes! Our mesh technology operates below 30 dB, making it whisper-quiet for discreet use anywhere."
    },
    {
        question: "What's included in the package?",
        answer: "You'll receive the nebulizer machine, adult mask, child mask, mouthpiece, and Type-C USB cable."
    },
    {
        question: "Do you offer Cash on Delivery?",
        answer: "Yes! We offer Cash on Delivery with free shipping all over Pakistan."
    }
]

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0)

    return (
        <section id="faq" className="py-16 bg-gradient-to-b from-white to-gray-50">
            <div className="container px-4 md:px-6 max-w-3xl mx-auto">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 bg-medical/10 px-4 py-2 rounded-full mb-4">
                        <HelpCircle className="h-5 w-5 text-medical" />
                        <span className="font-semibold text-medical">FAQ</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        Frequently Asked Questions
                    </h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition"
                            >
                                <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                                <ChevronDown
                                    className={`h-5 w-5 text-medical flex-shrink-0 transition-transform ${openIndex === index ? 'rotate-180' : ''
                                        }`}
                                />
                            </button>
                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0 }}
                                        animate={{ height: "auto" }}
                                        exit={{ height: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
