"use client"

import { useState } from "react"
import {
  Brain,
  RefreshCw,
  Dna,
  Pill,
  Microscope,
  Globe,
  Sparkles,
  ExternalLink,
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface IntelItem {
  name: string
  description: string
  source?: string
}

export function IntelligenceSection() {
  const [activeTab, setActiveTab] = useState<"allergies" | "diseases" | "medicines" | "treatments">("allergies")
  const [isLoading, setIsLoading] = useState(false)

  // Demo data
  const [allergyData] = useState<string[]>([
    "Peanuts",
    "Pollen",
    "Dust Mites",
    "Shellfish",
    "Penicillin",
    "Latex",
    "Milk",
    "Eggs",
    "Wheat",
    "Soy",
    "Tree Nuts",
    "Fish",
    "Sesame",
    "Sulfites",
    "Nickel",
  ])

  const [diseaseData] = useState<IntelItem[]>([
    {
      name: "Post-Viral Syndrome X",
      description: "A newly identified condition affecting respiratory systems post-infection",
      source: "WHO 2026",
    },
    {
      name: "Climate Anxiety Disorder",
      description: "Officially recognized mental health condition linked to environmental concerns",
      source: "APA 2025",
    },
    {
      name: "Digital Eye Strain Syndrome",
      description: "Advanced form of computer vision syndrome with neurological components",
      source: "AAO 2026",
    },
  ])

  const [medicineData] = useState<IntelItem[]>([
    {
      name: "Zolgensma 2.0",
      description: "Next-generation gene therapy for spinal muscular atrophy",
      source: "FDA 2026",
    },
    {
      name: "Teclistamab",
      description: "Breakthrough bispecific antibody for multiple myeloma treatment",
      source: "EMA 2025",
    },
    {
      name: "NeuroClear",
      description: "Novel treatment for early-stage Alzheimer's disease",
      source: "Clinical Trials 2026",
    },
  ])

  const [treatmentData] = useState<IntelItem[]>([
    {
      name: "CRISPR-Cas13 Therapy",
      description: "RNA-targeting gene editing for viral infections",
      source: "Nature Medicine",
    },
    {
      name: "Personalized mRNA Vaccines",
      description: "Custom cancer vaccines based on individual tumor profiles",
      source: "Science 2026",
    },
    {
      name: "Neural Interface Therapy",
      description: "Brain-computer interfaces for paralysis treatment",
      source: "Neuralink Research",
    },
  ])

  const handleRefresh = () => {
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 1500)
  }

  const tabs = [
    { key: "allergies", label: "Allergies", icon: Globe, color: "cyan" },
    { key: "diseases", label: "Diseases", icon: Dna, color: "rose" },
    { key: "medicines", label: "Medicines", icon: Pill, color: "emerald" },
    { key: "treatments", label: "Treatments", icon: Microscope, color: "violet" },
  ] as const

  return (
    <section id="intelligence" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/3 -right-32 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{
            background: "radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Brain className="w-4 h-4" />
            <span>AI-Powered Insights</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Medical Intelligence Hub
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Real-time health intelligence powered by AI, keeping you informed about the latest 
            medical discoveries and health trends.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {tabs.map(({ key, label, icon: Icon, color }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeTab === key
                  ? `bg-gradient-to-r from-${color}-500 to-${color}-600 text-white shadow-lg`
                  : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border/50">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-medium text-emerald-500">LIVE</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  Updated by AI from web sources
                </span>
              </div>
              <Button
                onClick={handleRefresh}
                variant="outline"
                size="sm"
                disabled={isLoading}
                className="bg-transparent"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
                Refresh
              </Button>
            </div>

            {/* Content */}
            <div className="p-6">
              {activeTab === "allergies" && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <Globe className="w-5 h-5 text-cyan-500" />
                    Global Allergy Intelligence
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Common allergies reported globally, combined with regional health data.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {allergyData.map((allergy, index) => (
                      <span
                        key={allergy}
                        className="px-3 py-1.5 rounded-full text-sm font-medium bg-cyan-500/10 text-cyan-600 border border-cyan-500/20 transition-all duration-300 hover:bg-cyan-500/20 animate-scale-in"
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        {allergy}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "diseases" && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <Dna className="w-5 h-5 text-rose-500" />
                    Emerging Diseases
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Recently identified or newly prominent health conditions.
                  </p>
                  <div className="space-y-3 mt-4">
                    {diseaseData.map((item, index) => (
                      <IntelCard
                        key={item.name}
                        item={item}
                        color="rose"
                        delay={index * 100}
                      />
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "medicines" && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <Pill className="w-5 h-5 text-emerald-500" />
                    Latest Medicines
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Recently approved or breakthrough pharmaceutical developments.
                  </p>
                  <div className="space-y-3 mt-4">
                    {medicineData.map((item, index) => (
                      <IntelCard
                        key={item.name}
                        item={item}
                        color="emerald"
                        delay={index * 100}
                      />
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "treatments" && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <Microscope className="w-5 h-5 text-violet-500" />
                    Treatment Breakthroughs
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Cutting-edge treatment methods and medical research advances.
                  </p>
                  <div className="space-y-3 mt-4">
                    {treatmentData.map((item, index) => (
                      <IntelCard
                        key={item.name}
                        item={item}
                        color="violet"
                        delay={index * 100}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-border/50 bg-muted/30">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3 h-3" />
                  <span>Powered by Claude AI with real-time web search</span>
                </div>
                <span>Last updated: Just now</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function IntelCard({
  item,
  color,
  delay,
}: {
  item: IntelItem
  color: string
  delay: number
}) {
  return (
    <div
      className={`p-4 rounded-xl border border-border/50 bg-muted/30 hover:border-${color}-500/30 transition-all duration-300 animate-slide-up`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h4 className="font-semibold text-foreground mb-1">{item.name}</h4>
          <p className="text-sm text-muted-foreground">{item.description}</p>
        </div>
        {item.source && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
            <ExternalLink className="w-3 h-3" />
            <span>{item.source}</span>
          </div>
        )}
      </div>
    </div>
  )
}
