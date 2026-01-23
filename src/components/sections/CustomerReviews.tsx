"use client"

import { Star, Quote } from "lucide-react"

export function CustomerReviews() {
    const reviews = [
        {
            name: "Ahmed K.",
            rating: 5,
            text: "Excellent product! Very effective and easy to use. Highly recommend for anyone needing respiratory care.",
            verified: true
        },
        {
            name: "Fatima R.",
            rating: 5,
            text: "Perfect for my child. Silent operation means no stress during treatment. Great quality!",
            verified: true
        },
        {
            name: "Usman M.",
            rating: 5,
            text: "Best value for money. Works exactly as described. Fast delivery and authentic product.",
            verified: true
        },
        {
            name: "Sara A.",
            rating: 5,
            text: "Compact and portable. I can take it anywhere. Very satisfied with the purchase.",
            verified: true
        }
    ]

    return (
        <section className="py-16 bg-white">
            <div className="container px-4 md:px-6 max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 bg-yellow-50 px-4 py-2 rounded-full mb-4">
                        <div className="flex">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                            ))}
                        </div>
                        <span className="font-bold text-gray-900">4.9/5</span>
                        <span className="text-gray-600">from 500+ reviews</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        Trusted by Customers
                    </h2>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {reviews.map((review, idx) => (
                        <div key={idx} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 relative">
                            <Quote className="absolute top-4 right-4 h-8 w-8 text-medical/10" />
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <div className="font-bold text-gray-900 text-lg">{review.name}</div>
                                    {review.verified && (
                                        <span className="text-xs text-green-600 font-medium">✓ Verified Purchase</span>
                                    )}
                                </div>
                                <div className="flex gap-0.5">
                                    {[...Array(review.rating)].map((_, i) => (
                                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                                    ))}
                                </div>
                            </div>
                            <p className="text-gray-700 leading-relaxed">{review.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
