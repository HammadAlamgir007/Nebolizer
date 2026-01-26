"use client"

import { Mail, Phone, MapPin } from "lucide-react"

export function ContactUs() {
    return (
        <section id="contact" className="py-16 bg-blue-50">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900">Contact Us</h2>
                    <p className="mt-4 text-gray-500">Have questions? We are here to help.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm text-center">
                        <div className="bg-medical/10 p-4 rounded-full mb-4">
                            <Phone className="h-6 w-6 text-medical" />
                        </div>
                        <h3 className="font-bold text-lg mb-2">Phone</h3>
                        <p className="text-gray-600">+92 339 0789804</p>
                        <p className="text-sm text-gray-400">Mon-Sat, 9am - 6pm</p>
                    </div>

                    <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm text-center">
                        <div className="bg-medical/10 p-4 rounded-full mb-4">
                            <Mail className="h-6 w-6 text-medical" />
                        </div>
                        <h3 className="font-bold text-lg mb-2">Email</h3>
                        <p className="text-gray-600">arsaqarslan@gmail.com</p>
                    </div>

                    <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm text-center">
                        <div className="bg-medical/10 p-4 rounded-full mb-4">
                            <MapPin className="h-6 w-6 text-medical" />
                        </div>
                        <h3 className="font-bold text-lg mb-2">Office</h3>
                        <p className="text-gray-600">Sohni Road, Sector I10/4,</p>
                        <p className="text-gray-600">Islamabad, Pakistan</p>
                    </div>
                </div>
            </div>
        </section>
    )
}
