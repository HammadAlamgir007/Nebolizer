"use client"

import { useState, createContext, useContext } from "react"
import { ShippingBanner } from "./ShippingBanner"
import { Header } from "./Header"
import { Footer } from "./Footer"
import { StickyMobileFooter } from "./StickyMobileFooter"
import { Modal } from "../ui/modal"
import { OrderForm } from "../checkout/OrderForm"
import { CheckCircle, MessageCircle } from "lucide-react"

interface AppContextType {
    openOrderModal: () => void
    addToCart: () => void
    cartCount: number
}

const AppContext = createContext<AppContextType>({
    openOrderModal: () => { },
    addToCart: () => { },
    cartCount: 0
})

export const useApp = () => useContext(AppContext)

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)
    const [cartCount, setCartCount] = useState(0)

    const openOrderModal = () => {
        setIsSuccess(false)
        setIsModalOpen(true)
    }

    const addToCart = () => {
        setCartCount(prev => prev + 1)
    }

    const handleOrderSuccess = () => {
        setIsSuccess(true)
        setCartCount(0)
    }

    return (
        <AppContext.Provider value={{ openOrderModal, addToCart, cartCount }}>
            <div className="min-h-screen pb-16 md:pb-0 font-body flex flex-col">
                <ShippingBanner />
                <Header onOrderClick={openOrderModal} cartCount={cartCount} />

                <main className="flex-1">
                    {children}
                </main>

                <Footer />
                <StickyMobileFooter onOrderClick={openOrderModal} />

                <Modal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    title={isSuccess ? "" : "Complete Your Order"}
                >
                    {isSuccess ? (
                        <div className="flex flex-col items-center justify-center space-y-4 py-8 text-center px-4">
                            <CheckCircle className="h-16 w-16 text-green-500 animate-bounce" />
                            <h3 className="text-2xl font-bold text-gray-900">Order Confirmed!</h3>
                            <p className="text-gray-500 max-w-xs">
                                We have received your order. A confirmation email has been sent.
                            </p>

                            <div className="flex flex-col w-full gap-3 mt-4">
                                <a
                                    href="https://wa.me/923150789804?text=I%20just%20placed%20an%20order%20on%20your%20website.%20Can%20you%20confirm%3F"
                                    target="_blank"
                                    className="flex items-center justify-center gap-2 bg-green-500 text-white py-3 rounded-full font-bold hover:bg-green-600 transition"
                                >
                                    <MessageCircle className="h-5 w-5" />
                                    Chat on WhatsApp
                                </a>

                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="text-gray-400 hover:text-gray-600 font-medium text-sm"
                                >
                                    Close Window
                                </button>
                            </div>
                        </div>
                    ) : (
                        <OrderForm onSuccess={handleOrderSuccess} />
                    )}
                </Modal>
            </div>
        </AppContext.Provider>
    )
}
