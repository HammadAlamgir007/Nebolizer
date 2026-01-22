import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-12 hidden md:block">
            <div className="container px-4 md:px-6 grid gap-8 md:grid-cols-4">
                <div>
                    <div className="flex items-center gap-2 mb-4">
                        <div className="relative h-10 w-10">
                            <Image
                                src="/logo.png"
                                alt="NebulizerPro"
                                fill
                                className="object-contain brightness-0 invert"
                            />
                        </div>
                        <span className="text-xl font-bold text-white">NebulizerPro</span>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        Professional respiratory solutions for a healthier, more mobile life. Trusted by thousands across Pakistan.
                    </p>
                </div>

                <div>
                    <h3 className="font-bold text-white mb-4">Quick Links</h3>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/" className="hover:text-white transition">Home</Link></li>
                        <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
                        <li><Link href="/contact" className="hover:text-white transition">Contact Us</Link></li>
                        <li><Link href="/#faq" className="hover:text-white transition">FAQ</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-bold text-white mb-4">Contact Info</h3>
                    <ul className="space-y-3 text-sm">
                        <li className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-medical" />
                            <span>+92 315 0789804</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-medical" />
                            <span>support@nebulizerpro.pk</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-medical" />
                            <span>Gulberg III, Lahore</span>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-bold text-white mb-4">Follow Us</h3>
                    <div className="flex gap-3 mb-4">
                        <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-medical transition">
                            <Facebook className="h-5 w-5" />
                        </a>
                        <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-medical transition">
                            <Instagram className="h-5 w-5" />
                        </a>
                        <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-medical transition">
                            <Twitter className="h-5 w-5" />
                        </a>
                    </div>
                    <p className="text-xs text-gray-500">
                        Stay updated with our latest offers and health tips.
                    </p>
                </div>
            </div>
            <div className="container mt-8 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
                <p>© 2026 NebulizerPro. All rights reserved. | <Link href="#" className="hover:text-white">Privacy Policy</Link> | <Link href="#" className="hover:text-white">Terms of Service</Link></p>
            </div>
        </footer>
    )
}
