"use client"

import { useState, useEffect } from "react"
import { X, ArrowRight, ArrowLeft, User, Mail, Phone, MapPin, Heart, AlertTriangle, Pill, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  onComplete: (userData: UserData) => void
}

export interface UserData {
  name: string
  email: string
  phone: string
  address: string
  diseases: string
  allergies: string[]
}

export function AuthModal({ isOpen, onClose, onComplete }: AuthModalProps) {
  const [step, setStep] = useState(1)
  const [isSignIn, setIsSignIn] = useState(true)
  const [formData, setFormData] = useState<UserData>({
    name: "",
    email: "",
    phone: "",
    address: "",
    diseases: "",
    allergies: [],
  })
  const [allergyInputs, setAllergyInputs] = useState({
    food: "",
    env: "",
    drug: "",
  })

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [isOpen])

  const handleInputChange = (field: keyof UserData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleAllergyChange = (type: "food" | "env" | "drug", value: string) => {
    setAllergyInputs((prev) => ({ ...prev, [type]: value }))
  }

  const handleNext = () => {
    if (step === 1 && (!formData.name || !formData.email)) {
      return
    }
    setStep(2)
  }

  const handleComplete = () => {
    const allergies = [allergyInputs.food, allergyInputs.env, allergyInputs.drug]
      .join(",")
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s !== "")

    const finalData = { ...formData, allergies }
    onComplete(finalData)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {/* Floating Orbs */}
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-30 blur-3xl"
          style={{
            background: "radial-gradient(circle, hsl(190 90% 50%) 0%, transparent 70%)",
            animation: "orb-float-1 20s ease-in-out infinite",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-25 blur-3xl"
          style={{
            background: "radial-gradient(circle, hsl(170 80% 45%) 0%, transparent 70%)",
            animation: "orb-float-2 25s ease-in-out infinite",
          }}
        />
        <div
          className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full opacity-20 blur-3xl"
          style={{
            background: "radial-gradient(circle, hsl(200 90% 55%) 0%, transparent 70%)",
            animation: "orb-float-3 18s ease-in-out infinite",
          }}
        />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(hsl(190 90% 50% / 0.1) 1px, transparent 1px),
              linear-gradient(90deg, hsl(190 90% 50% / 0.1) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />

        {/* Particle dots */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400/40 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `fade-in 2s ease-out ${i * 0.1}s forwards, float ${3 + Math.random() * 4}s ease-in-out ${i * 0.2}s infinite`,
              opacity: 0,
            }}
          />
        ))}
      </div>

      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-50 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/10"
      >
        <X className="w-6 h-6 text-white" />
      </button>

      {/* Auth Container */}
      <div className="relative z-10 w-full max-w-lg mx-4 perspective-1000">
        <div
          className="transform-3d animate-scale-in"
          style={{ animationDuration: "0.5s" }}
        >
          {/* Glass Card */}
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
            {/* Inner glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-teal-500/10 pointer-events-none" />

            {/* Header */}
            <div className="relative p-8 border-b border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-teal-400 flex items-center justify-center neon-glow">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <span className="text-2xl font-bold text-white">PulseCare</span>
              </div>

              {/* Toggle */}
              <div className="flex gap-2 p-1 rounded-xl bg-white/5 border border-white/10">
                <button
                  onClick={() => setIsSignIn(true)}
                  className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isSignIn
                      ? "bg-gradient-to-r from-cyan-500 to-teal-500 text-white shadow-lg neon-glow"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  Sign In
                </button>
                <button
                  onClick={() => setIsSignIn(false)}
                  className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all duration-300 ${
                    !isSignIn
                      ? "bg-gradient-to-r from-cyan-500 to-teal-500 text-white shadow-lg neon-glow"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  Sign Up
                </button>
              </div>
            </div>

            {/* Progress Bar (Sign Up only) */}
            {!isSignIn && (
              <div className="px-8 pt-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs text-white/60">Step {step} of 2</span>
                  <span className="text-xs text-cyan-400">
                    {step === 1 ? "Personal Info" : "Health Profile"}
                  </span>
                </div>
                <div className="h-1 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-teal-400 transition-all duration-500 ease-out"
                    style={{ width: step === 1 ? "50%" : "100%" }}
                  />
                </div>
              </div>
            )}

            {/* Form Content */}
            <div className="p-8">
              {isSignIn ? (
                /* Sign In Form */
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2">Welcome Back</h2>
                    <p className="text-white/60 text-sm">Sign in to access your health dashboard</p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-white/80 text-sm">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                        <Input
                          type="email"
                          placeholder="you@example.com"
                          className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-cyan-400/50 focus:ring-cyan-400/20 h-12"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-white/80 text-sm">Password</Label>
                      <Input
                        type="password"
                        placeholder="Enter your password"
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-cyan-400/50 focus:ring-cyan-400/20 h-12"
                      />
                    </div>
                  </div>

                  <Button className="w-full h-12 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-white font-semibold rounded-xl transition-all duration-300 neon-glow hover:neon-glow-strong">
                    Sign In
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>

                  <p className="text-center text-white/40 text-sm">
                    {"Don't have an account? "}
                    <button
                      onClick={() => setIsSignIn(false)}
                      className="text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      Create one
                    </button>
                  </p>
                </div>
              ) : step === 1 ? (
                /* Sign Up Step 1 */
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2">Create Your Account</h2>
                    <p className="text-white/60 text-sm">{"Let's get started with your health journey"}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-white/80 text-sm">Full Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                        <Input
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          placeholder="John Doe"
                          className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-cyan-400/50 focus:ring-cyan-400/20 h-12"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-white/80 text-sm">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                        <Input
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          placeholder="you@example.com"
                          className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-cyan-400/50 focus:ring-cyan-400/20 h-12"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-white/80 text-sm">Mobile Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                        <Input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          placeholder="+1 (555) 000-0000"
                          className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-cyan-400/50 focus:ring-cyan-400/20 h-12"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-white/80 text-sm">Address</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                        <Input
                          value={formData.address}
                          onChange={(e) => handleInputChange("address", e.target.value)}
                          placeholder="123 Health Street"
                          className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-cyan-400/50 focus:ring-cyan-400/20 h-12"
                        />
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={handleNext}
                    disabled={!formData.name || !formData.email}
                    className="w-full h-12 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-white font-semibold rounded-xl transition-all duration-300 neon-glow hover:neon-glow-strong disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continue to Health Profile
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              ) : (
                /* Sign Up Step 2 */
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2">Health Profile</h2>
                    <p className="text-white/60 text-sm">Help us personalize your experience</p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-white/80 text-sm flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-400" />
                        Chronic Conditions
                      </Label>
                      <Input
                        value={formData.diseases}
                        onChange={(e) => handleInputChange("diseases", e.target.value)}
                        placeholder="e.g., Diabetes, Hypertension"
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-cyan-400/50 focus:ring-cyan-400/20 h-12"
                      />
                    </div>

                    <div className="space-y-3">
                      <Label className="text-white/80 text-sm flex items-center gap-2">
                        <Pill className="w-4 h-4 text-rose-400" />
                        Allergies
                      </Label>
                      
                      <div className="space-y-3 p-4 rounded-xl bg-white/5 border border-white/10">
                        <div className="space-y-1.5">
                          <span className="text-xs text-white/50">Food Allergies</span>
                          <Input
                            value={allergyInputs.food}
                            onChange={(e) => handleAllergyChange("food", e.target.value)}
                            placeholder="e.g., Nuts, Shellfish"
                            className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-cyan-400/50 h-10 text-sm"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <span className="text-xs text-white/50">Environmental Allergies</span>
                          <Input
                            value={allergyInputs.env}
                            onChange={(e) => handleAllergyChange("env", e.target.value)}
                            placeholder="e.g., Pollen, Dust"
                            className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-cyan-400/50 h-10 text-sm"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <span className="text-xs text-white/50">Drug Allergies</span>
                          <Input
                            value={allergyInputs.drug}
                            onChange={(e) => handleAllergyChange("drug", e.target.value)}
                            placeholder="e.g., Penicillin"
                            className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-cyan-400/50 h-10 text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      onClick={() => setStep(1)}
                      variant="outline"
                      className="flex-1 h-12 bg-transparent border-white/20 text-white hover:bg-white/10 rounded-xl"
                    >
                      <ArrowLeft className="mr-2 w-4 h-4" />
                      Back
                    </Button>
                    <Button
                      onClick={handleComplete}
                      className="flex-1 h-12 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-white font-semibold rounded-xl transition-all duration-300 neon-glow hover:neon-glow-strong"
                    >
                      Complete Setup
                      <Check className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
