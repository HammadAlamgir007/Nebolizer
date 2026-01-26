import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
    return (
        <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300 py-12">
            <div className="container px-4 md:px-6 max-w-6xl mx-auto">
                <div className="grid gap-8 md:grid-cols-4 mb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="relative h-10 w-10">
                                <Image
                                    src="/logo.png"
                                    alt="ARSAQ"
                                    fill
                                    className="object-contain brightness-0 invert"
                                />
                            </div>
                            <span className="text-xl font-bold text-white">ARSAQ</span>
                        </div>
                        <p className="text-sm text-gray-400 leading-relaxed">
                            Professional respiratory solutions for a healthier life.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-bold text-white mb-4 text-sm">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/" className="hover:text-white transition">Home</Link></li>
                            <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
                            <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-white mb-4 text-sm">Contact</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-center gap-2">
                                <Phone className="h-4 w-4 text-medical" />
                                <span>+92 339 0789804</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail className="h-4 w-4 text-medical" />
                                <span className="text-xs">arsaqarslan@gmail.com</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-medical" />
                                <span className="text-xs">Sohni Road, Sector I10/4, Islamabad, Pakistan</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-white mb-4 text-sm">Follow Us</h3>
                        <div className="flex gap-3">
                            <a href="#" className="bg-gray-800 p-2.5 rounded-lg hover:bg-medical transition">
                                <Facebook className="h-4 w-4" />
                            </a>
                            <a href="#" className="bg-gray-800 p-2.5 rounded-lg hover:bg-medical transition">
                                <Instagram className="h-4 w-4" />
                            </a>
                            <a href="#" className="bg-gray-800 p-2.5 rounded-lg hover:bg-medical transition">
                                <Twitter className="h-4 w-4" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
                    <p>© 2026 ARSAQ. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
