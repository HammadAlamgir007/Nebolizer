"use client"

import { Package, FileText } from "lucide-react"

export function Specifications() {
    const specs = [
        { label: "Type", value: "Mesh nebulizer with vibrating mesh technology" },
        { label: "Weight", value: "100-200 grams (Ultra lightweight)" },
        { label: "Capacity", value: "5-10 ml medication capacity" },
        { label: "Particle Size", value: "2-5 micrometers for deep lung penetration" },
        { label: "Power", value: "USB rechargeable, 1-2 hours per charge" },
        { label: "Noise Level", value: "Below 30 dB (Whisper quiet)" },
        { label: "Operation", value: "One-touch with adjustable intensity" },
    ]

    const packageItems = [
        "1 × Nebulizer Machine",
        "1 × Adult Mask",
        "1 × Child Mask",
        "1 × Mouthpiece",
        "1 × Type-C USB Cable"
    ]

    return (
        <section className="py-16 bg-gray-50">
            <div className="container px-4 md:px-6 max-w-5xl mx-auto">
                <div className="grid md:grid-cols-2 gap-8">
                    {/* Specifications */}
                    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="bg-medical/10 p-2 rounded-lg">
                                <FileText className="h-6 w-6 text-medical" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">Specifications</h2>
                        </div>
                        <div className="space-y-4">
                            {specs.map((spec, idx) => (
                                <div key={idx} className="pb-4 border-b border-gray-100 last:border-0">
                                    <dt className="font-semibold text-gray-900 mb-1">{spec.label}</dt>
                                    <dd className="text-gray-600 text-sm">{spec.value}</dd>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Package Include */}
                    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="bg-medical/10 p-2 rounded-lg">
                                <Package className="h-6 w-6 text-medical" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">What's Included</h2>
                        </div>
                        <ul className="space-y-4">
                            {packageItems.map((item, idx) => (
                                <li key={idx} className="flex items-center gap-3 text-gray-700">
                                    <div className="h-2 w-2 rounded-full bg-medical flex-shrink-0"></div>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-6 pt-6 border-t border-gray-100">
                            <p className="text-sm text-gray-500 italic">
                                Everything you need for immediate use, right out of the box.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
