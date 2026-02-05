"use client"

import { ArrowDown, Sparkles, Shield, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeroSectionProps {
  onAuthClick: () => void
}

export function HeroSection({ onAuthClick }: HeroSectionProps) {
  const scrollToFeatures = () => {
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/30" />
      
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 -left-20 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{
            background: "radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)",
            animation: "orb-float-1 25s ease-in-out infinite",
          }}
        />
        <div
          className="absolute bottom-1/4 -right-20 w-80 h-80 rounded-full opacity-15 blur-3xl"
          style={{
            background: "radial-gradient(circle, hsl(var(--accent)) 0%, transparent 70%)",
            animation: "orb-float-2 30s ease-in-out infinite",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 blur-3xl"
          style={{
            background: "radial-gradient(circle, hsl(var(--primary)) 0%, transparent 60%)",
          }}
        />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Healthcare Platform</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight animate-slide-up">
            Your Health,{" "}
            <span className="bg-gradient-to-r from-cyan-500 via-teal-500 to-emerald-500 bg-clip-text text-transparent">
              Digitally Organized
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up stagger-1 text-pretty">
            Track your medications, manage appointments, and stay informed with AI-powered 
            health insights. Your complete healthcare companion in one place.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up stagger-2">
            <Button
              onClick={onAuthClick}
              size="lg"
              className="w-full sm:w-auto bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-white font-semibold rounded-xl px-8 h-14 text-base shadow-xl transition-all duration-300 hover:shadow-cyan-500/30 hover:shadow-2xl neon-glow hover:neon-glow-strong"
            >
              Get Started Free
            </Button>
            <Button
              onClick={scrollToFeatures}
              variant="outline"
              size="lg"
              className="w-full sm:w-auto bg-transparent border-2 border-border hover:border-primary/50 hover:bg-primary/5 rounded-xl px-8 h-14 text-base font-medium transition-all duration-300"
            >
              Explore Features
              <ArrowDown className="ml-2 w-4 h-4" />
            </Button>
          </div>

          {/* Stats/Trust indicators */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-2xl mx-auto animate-slide-up stagger-3">
            <div className="flex flex-col items-center p-4 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-3">
                <Shield className="w-6 h-6 text-cyan-500" />
              </div>
              <span className="text-2xl font-bold text-foreground">256-bit</span>
              <span className="text-sm text-muted-foreground">Encryption</span>
            </div>
            <div className="flex flex-col items-center p-4 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center mb-3">
                <Clock className="w-6 h-6 text-teal-500" />
              </div>
              <span className="text-2xl font-bold text-foreground">24/7</span>
              <span className="text-sm text-muted-foreground">AI Assistance</span>
            </div>
            <div className="hidden md:flex flex-col items-center p-4 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm col-span-2 md:col-span-1">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-3">
                <Sparkles className="w-6 h-6 text-emerald-500" />
              </div>
              <span className="text-2xl font-bold text-foreground">100K+</span>
              <span className="text-sm text-muted-foreground">Active Users</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-1.5">
          <div className="w-1.5 h-3 rounded-full bg-muted-foreground/50 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
