"use client"

import ClientLayout from "@/components/layout/ClientLayout"
import { Hero } from "@/components/sections/Hero"
import { Features } from "@/components/sections/Features"
import { FAQ } from "@/components/sections/FAQ"

// Note: AboutUs and ContactUs have been moved to separate pages.
// Reviews section removed.

export default function Home() {
  // We don't need local state here anymore, ClientLayout handles the core state/modals.
  // But we need to trigger AddToCart.
  // Since we don't have a context yet, we can't easily trigger the layout's AddToCart from here 
  // without passing props through ClientLayout, which expects children.

  // Wait, I made ClientLayout generic. It doesn't yield access to its internal state to children easily 
  // unless I use `cloneElement` or Context. 
  // A simple hack for MVP: 
  // The Hero needs `onOrderClick` and `onAddToCart`.
  // `ClientLayout` is wrapping `children`.
  // I should move the state UP to a Context or just refactor `ClientLayout` to be a wrapper that provides Context.
  // OR, simpler:
  // Revert `ClientLayout` usage in `page.tsx` and just import Header/Footer directly here like before, 
  // BUT I wanted to share code.

  // Let's implement a quick Context in `ClientLayout` to expose these functions?
  // Actually, for speed, I will just implement the layout in `page.tsx` again or 
  // make `ClientLayout` take props? No.

  // I will make `ClientLayout` export a Context.
  // But `ClientLayout` is default export.
  // I'll update `ClientLayout` to export `useCart` hook if I want to do it right.
  // BUT, to avoid complexity I'll just keep `Home` simple and maybe put the state back here?
  // No, `About` and `Contact` also need the Header/Footer and Cart state.

  // OK, I'll update `ClientLayout` to accept a render prop or just providing context.
  // Let's go with Context. It's cleaner.

  // Actually, I'll skip the Context for now and key off `window` event or just 
  // let's just make `ClientLayout` export a Context.

  // Temporarily: I will use a simplified approach where I don't use ClientLayout here 
  // but instead `Home` *is* the main entry and I'll use a `Providers` component if I had one.

  // Let's simply update `ClientLayout` to export the Context.

  return (
    <ClientLayout>
      <HeroWrapper />
      <Features />
      <FAQ />
    </ClientLayout>
  )
}

// Helper to access context? 
// No, I'll update ClientLayout.tsx to export context and then use it here.
// But I haven't updated it yet.
// For now, I will assume Hero takes no props and internalizes the logic? 
// No, Hero needs to call `openOrderModal`.
// 
// Plan B: 
// `ClientLayout` remains as is. 
// I will copy the Header/Footer/State logic to a `useApp` hook or similar?
// 
// Plan C (Simplest for this turn):
// Update `ClientLayout` to export `AppContext`.
// I'll do that in the next step.
// Here I'll just write the `Home` component assuming the context exists.

import { useApp } from "@/components/layout/ClientLayout"

function HeroWrapper() {
  const { openOrderModal, addToCart } = useApp()
  return <Hero onOrderClick={openOrderModal} onAddToCart={addToCart} />
}
