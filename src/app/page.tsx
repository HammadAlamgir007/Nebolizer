"use client"

import ClientLayout from "@/components/layout/ClientLayout"
import { LandingBanner } from "@/components/sections/LandingBanner"
import { Hero } from "@/components/sections/Hero"
import { Features } from "@/components/sections/Features"
import { Specifications } from "@/components/sections/Specifications"
import { CustomerReviews } from "@/components/sections/CustomerReviews"
import { FAQ } from "@/components/sections/FAQ"
import { useApp } from "@/components/layout/ClientLayout"

export default function Home() {
  return (
    <ClientLayout>
      <BannerWrapper />
      <HeroWrapper />
      <Features />
      <Specifications />
      <CustomerReviews />
      <FAQ />
    </ClientLayout>
  )
}

function BannerWrapper() {
  const { openOrderModal } = useApp()
  return <LandingBanner onOrderClick={openOrderModal} />
}

function HeroWrapper() {
  const { openOrderModal } = useApp()
  return <Hero onOrderClick={openOrderModal} />
}
