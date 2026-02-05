"use client"

import { useEffect, useRef, useState } from "react"
import {
  Calendar,
  ScanLine,
  Video,
  AlertCircle,
  Cloud,
  CreditCard,
  LayoutDashboard,
  Lock,
} from "lucide-react"

const features = [
  {
    icon: Calendar,
    title: "Smart Daily Regimen",
    description:
      "Categorized morning, evening, and night tracking with precise before/after food allocation for optimal medication management.",
    color: "cyan",
    gradient: "from-cyan-500 to-cyan-600",
  },
  {
    icon: ScanLine,
    title: "AI Prescription Scanner",
    description:
      "Advanced OCR technology reads your handwritten prescriptions and automatically populates your medication schedule.",
    color: "teal",
    gradient: "from-teal-500 to-teal-600",
  },
  {
    icon: Video,
    title: "Video Consultations",
    description:
      "Real-time WebRTC-powered video calls with verified specialists directly from your dashboard, anytime, anywhere.",
    color: "emerald",
    gradient: "from-emerald-500 to-emerald-600",
  },
  {
    icon: AlertCircle,
    title: "One-Click SOS",
    description:
      "Emergency card displaying blood type, critical allergies, and contact info for paramedics in critical situations.",
    color: "rose",
    gradient: "from-rose-500 to-rose-600",
  },
  {
    icon: Cloud,
    title: "Community Allergy Cloud",
    description:
      "Real-time data visualization of common regional allergies combined with your personal health profile for better awareness.",
    color: "violet",
    gradient: "from-violet-500 to-violet-600",
  },
  {
    icon: CreditCard,
    title: "Shop Cheaply",
    description:
      "Instant price comparison across global pharmacies to ensure you get the most affordable medication options available.",
    color: "amber",
    gradient: "from-amber-500 to-amber-600",
  },
  {
    icon: LayoutDashboard,
    title: "Health Dashboard",
    description:
      "Glassmorphic overview of your adherence rates, upcoming appointments, and active medical alerts at a glance.",
    color: "blue",
    gradient: "from-blue-500 to-blue-600",
  },
  {
    icon: Lock,
    title: "Private Vault",
    description:
      "Encrypted local storage for your medical records, profile photos, and past prescriptions with bank-level security.",
    color: "slate",
    gradient: "from-slate-500 to-slate-600",
  },
]

export function FeaturesSection() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"))
            if (!visibleItems.includes(index)) {
              setVisibleItems((prev) => [...prev, index])
            }
          }
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    )

    const cards = sectionRef.current?.querySelectorAll(".feature-card")
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [visibleItems])

  return (
    <section id="features" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 via-background to-background" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6" ref={sectionRef}>
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <LayoutDashboard className="w-4 h-4" />
            <span>Complete Healthcare Suite</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            The PulseCare Suite
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            A complete healthcare ecosystem designed for 2026 and beyond. Everything you need 
            to manage your health in one unified platform.
          </p>
        </div>

        {/* Features Grid - Bento Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            const isVisible = visibleItems.includes(index)
            const isLarge = index === 0 || index === 3 || index === 4 || index === 7

            return (
              <div
                key={feature.title}
                data-index={index}
                className={`feature-card group relative overflow-hidden rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6 transition-all duration-500 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 ${
                  isLarge ? "md:col-span-2 lg:col-span-2" : ""
                } ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{
                  transitionDelay: `${index * 100}ms`,
                }}
              >
                {/* Hover glow effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-5`} />
                </div>

                {/* Icon */}
                <div
                  className={`relative w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 shadow-lg transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className="w-7 h-7 text-white" />
                  <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${feature.gradient} opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-50`} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>

                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className={`absolute top-4 right-4 w-2 h-2 rounded-full bg-gradient-to-br ${feature.gradient}`} />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
