"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { PrescriptionScannerSection } from "@/components/prescription-scanner-section"
import { DashboardSection } from "@/components/dashboard-section"
import { AppointmentCalendarSection } from "@/components/appointment-calendar-section"
import { IntelligenceSection } from "@/components/intelligence-section"
import { AllergyCloudSection } from "@/components/allergy-cloud-section"
import { TelehealthSection } from "@/components/telehealth-section"
import { PriceComparisonSection } from "@/components/price-comparison-section"
import { PrivateVaultSection } from "@/components/private-vault-section"
import { SOSButton } from "@/components/sos-button"
import { Footer } from "@/components/footer"
import { AuthModal, type UserData } from "@/components/auth-modal"

export default function PulseCarePage() {
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [user, setUser] = useState<UserData | null>(null)
  const [isDark, setIsDark] = useState(false)

  // Load user and theme from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }

    const savedTheme = localStorage.getItem("theme")
    if (savedTheme === "dark") {
      setIsDark(true)
      document.documentElement.classList.add("dark")
    }
  }, [])

  const handleThemeToggle = () => {
    setIsDark(!isDark)
    if (!isDark) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }

  const handleAuthComplete = (userData: UserData) => {
    setUser(userData)
    localStorage.setItem("currentUser", JSON.stringify(userData))
    setIsAuthOpen(false)
  }

  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      {/* Header */}
      <Header
        onAuthClick={() => setIsAuthOpen(true)}
        user={user}
        isDark={isDark}
        onThemeToggle={handleThemeToggle}
      />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <HeroSection onAuthClick={() => setIsAuthOpen(true)} />

        {/* Features Overview */}
        <FeaturesSection />

        {/* AI Prescription Scanner - Interactive Demo */}
        <PrescriptionScannerSection />

        {/* Health Dashboard - Medicine Tracking */}
        <DashboardSection />

        {/* Appointment Calendar */}
        <AppointmentCalendarSection />

        {/* Medical Intelligence Hub */}
        <IntelligenceSection />

        {/* Community Allergy Cloud */}
        <AllergyCloudSection />

        {/* Video Consultations / Telehealth */}
        <TelehealthSection />

        {/* Price Comparison / Shop Cheaply */}
        <PriceComparisonSection />

        {/* Private Medical Vault */}
        <PrivateVaultSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* SOS Button - Fixed Position */}
      <SOSButton user={user} />

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onComplete={handleAuthComplete}
      />
    </div>
  )
}
