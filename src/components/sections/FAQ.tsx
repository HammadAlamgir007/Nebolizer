"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"

const faqs = [
    {
        question: "Is this suitable for children?",
        answer: "Yes, it comes with both adult and child masks, and it's silent operation makes it perfect for sleeping babies."
    },
    {
        question: "How do I clean it?",
        answer: "Simply detach the medication cup and rinse with warm water. Do not wash the main unit."
    },
    {
        question: "Does it work with batteries?",
        answer: "Yes, it can run on 2 AA batteries or via the included USB cable."
    },
    {
        question: "What is the warranty?",
        answer: "We offer a 1-year replacement warranty for any technical faults."
    }
]

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0)

    return (
        <section id="faq" className="py-16 bg-white">
            <div className="container px-4 md:px-6 max-w-3xl">
                <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Frequently Asked Questions</h2>
                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <div key={i} className="border rounded-lg overflow-hidden">
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="flex w-full items-center justify-between p-4 text-left font-medium bg-gray-50 hover:bg-gray-100 transition"
                            >
                                {faq.question}
                                <ChevronDown className={`h-5 w-5 transition-transform ${openIndex === i ? "rotate-180" : ""}`} />
                            </button>
                            <AnimatePresence>
                                {openIndex === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <div className="p-4 text-gray-600 border-t bg-white">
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
