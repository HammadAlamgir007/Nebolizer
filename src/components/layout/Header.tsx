"use client"

import Link from "next/link"
import Image from "next/image"
import { ShoppingCart, Menu, X } from "lucide-react"
import { Button } from "../ui/button"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export function Header({ onOrderClick, cartCount }: { onOrderClick: () => void, cartCount: number }) {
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
            "sticky top-0 z-40 w-full transition-all duration-300",
            scrolled ? "bg-white/95 backdrop-blur-md shadow-md border-b" : "bg-white/95 backdrop-blur-md shadow-sm border-b"
        )}>
            <div className="container flex h-16 items-center justify-between">
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="relative h-10 w-10 transition-transform group-hover:scale-110">
                        <Image
                            src="/logo.png"
                            alt="NebulizerPro Logo"
                            fill
                            className="object-contain"
                        />
                    </div>
                    <span className="text-xl font-bold text-gray-900 tracking-tight hidden sm:inline">NebulizerPro</span>
                </Link>

                <nav className="hidden md:flex gap-6 items-center">
                    <Link href="/" className="text-sm font-medium hover:text-medical transition">Home</Link>
                    <Link href="/about" className="text-sm font-medium hover:text-medical transition">About Us</Link>
                    <Link href="/contact" className="text-sm font-medium hover:text-medical transition">Contact Us</Link>
                </nav>

                <div className="flex items-center gap-3">
                    {/* Cart Button with improved UI */}
                    <div className="relative group">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="relative hover:bg-blue-50"
                            onClick={onOrderClick}
                        >
                            <ShoppingCart className="h-6 w-6 text-gray-700" />
                            {cartCount > 0 ? (
                                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-alert text-[10px] font-bold text-white animate-bounce">
                                    {cartCount}
                                </span>
                            ) : null}
                        </Button>

                        {/* Tooltip for empty cart */}
                        {cartCount === 0 && (
                            <div className="absolute top-full right-0 mt-2 hidden group-hover:block">
                                <div className="bg-gray-900 text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap shadow-lg">
                                    No items in cart
                                    <div className="absolute -top-1 right-4 w-2 h-2 bg-gray-900 rotate-45"></div>
                                </div>
                            </div>
                        )}
                    </div>

                    <Button onClick={onOrderClick} className="hidden md:inline-flex bg-medical hover:bg-medical-dark">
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
                        <Link href="/" className="text-sm font-medium hover:text-medical transition py-2" onClick={() => setMobileMenuOpen(false)}>Home</Link>
                        <Link href="/about" className="text-sm font-medium hover:text-medical transition py-2" onClick={() => setMobileMenuOpen(false)}>About Us</Link>
                        <Link href="/contact" className="text-sm font-medium hover:text-medical transition py-2" onClick={() => setMobileMenuOpen(false)}>Contact Us</Link>
                    </nav>
                </div>
            )}
        </header>
    )
}
