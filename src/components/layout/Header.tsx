"use client"

import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { Button } from "../ui/button"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export function Header({ onOrderClick }: { onOrderClick: () => void }) {
    const [scrolled, setScrolled] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <header className={cn(
            "sticky top-0 z-40 w-full transition-all duration-300 bg-white border-b",
            scrolled ? "shadow-md" : "shadow-sm"
        )}>
            <div className="container flex h-20 items-center justify-between">
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="relative h-12 w-12 transition-transform group-hover:scale-105">
                        <Image
                            src="/logo.png"
                            alt="ARSAQ Logo"
                            fill
                            className="object-contain"
                        />
                    </div>
                    <span className="text-2xl font-bold text-gray-900 tracking-tight">ARSAQ</span>
                </Link>

                <nav className="hidden md:flex gap-8 items-center">
                    <Link href="/" className="text-sm font-semibold hover:text-medical transition">Home</Link>
                    <Link href="/about" className="text-sm font-semibold hover:text-medical transition">About</Link>
                    <Link href="/contact" className="text-sm font-semibold hover:text-medical transition">Contact</Link>
                </nav>

                <div className="flex items-center gap-3">
                    <Button
                        onClick={onOrderClick}
                        className="bg-gradient-to-r from-medical to-blue-600 hover:from-medical-dark hover:to-blue-700 text-white font-bold px-6 hidden md:inline-flex"
                    >
                        Order Now
                    </Button>

                    <Button
                        variant="ghost"
                        size="icon"
                        className="md:hidden"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </Button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t bg-white">
                    <nav className="container py-4 flex flex-col gap-3">
                        <Link href="/" className="text-sm font-semibold hover:text-medical transition py-2" onClick={() => setMobileMenuOpen(false)}>Home</Link>
                        <Link href="/about" className="text-sm font-semibold hover:text-medical transition py-2" onClick={() => setMobileMenuOpen(false)}>About</Link>
                        <Link href="/contact" className="text-sm font-semibold hover:text-medical transition py-2" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
                        <Button onClick={() => { onOrderClick(); setMobileMenuOpen(false); }} className="bg-gradient-to-r from-medical to-blue-600 hover:from-medical-dark hover:to-blue-700 mt-2">
                            Order Now
                        </Button>
                    </nav>
                </div>
            )}
        </header>
    )
}
