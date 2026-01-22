import { AboutUs } from "@/components/sections/AboutUs"
import { Header } from "@/components/layout/Header" // We need header here too, or move layout to root layout.
// For simplicity in this app structure, I'll assume Header is in RootLayout? 
// Checking RootLayout... it just yields children.
// So I need to include Header/Footer in a common layout or import them here.
// But `Header` has state (cartCount, onOrderClick). 
// This state lifting is tricky with Next.js App Router if I don't use a Context provider.
// Given strict "Refactoring" request, I should probably move Header/Footer to a `ClientLayout` or just import them.
// But wait, `cartCount` is in `page.tsx` currently. 
// I need to lift `cartCount` to a Context or just ignore cart persistence across pages for this MVP level request?
// "add to cart button" was requested.
// I'll create a simple CartContext to share state.

import ClientLayout from "@/components/layout/ClientLayout"

export default function AboutPage() {
    return (
        <ClientLayout>
            <div className="pt-16">
                <AboutUs />
            </div>
        </ClientLayout>
    )
}
