"use client"

import { useState, useEffect } from "react"
import {
  Cloud,
  MapPin,
  AlertTriangle,
  RefreshCw,
  Wind,
  Thermometer,
  Droplets,
  TreeDeciduous,
  Leaf,
  Bug,
  Home,
  Activity,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface AllergenData {
  name: string
  level: "low" | "moderate" | "high" | "very-high"
  trend: "up" | "down" | "stable"
  count: number
  icon: typeof Wind
}

interface RegionData {
  name: string
  riskLevel: "low" | "moderate" | "high"
  topAllergens: string[]
  forecast: string
}

export function AllergyCloudSection() {
  const [selectedRegion, setSelectedRegion] = useState("New York")
  const [isLoading, setIsLoading] = useState(false)
  const [personalAllergens, setPersonalAllergens] = useState<string[]>([
    "Pollen",
    "Dust Mites",
  ])

  const allergenData: AllergenData[] = [
    { name: "Tree Pollen", level: "high", trend: "up", count: 847, icon: TreeDeciduous },
    { name: "Grass Pollen", level: "moderate", trend: "stable", count: 423, icon: Leaf },
    { name: "Ragweed", level: "low", trend: "down", count: 156, icon: Wind },
    { name: "Dust Mites", level: "high", trend: "up", count: 721, icon: Home },
    { name: "Mold Spores", level: "moderate", trend: "stable", count: 389, icon: Droplets },
    { name: "Pet Dander", level: "low", trend: "stable", count: 234, icon: Bug },
  ]

  const regions: RegionData[] = [
    {
      name: "New York",
      riskLevel: "high",
      topAllergens: ["Tree Pollen", "Dust Mites"],
      forecast: "Elevated pollen counts expected through the week",
    },
    {
      name: "Los Angeles",
      riskLevel: "moderate",
      topAllergens: ["Grass Pollen", "Smog"],
      forecast: "Moderate conditions with afternoon winds",
    },
    {
      name: "Chicago",
      riskLevel: "low",
      topAllergens: ["Mold Spores"],
      forecast: "Good air quality, minimal allergen activity",
    },
    {
      name: "Miami",
      riskLevel: "moderate",
      topAllergens: ["Humidity", "Mold"],
      forecast: "High humidity may trigger symptoms",
    },
  ]

  const currentRegion = regions.find((r) => r.name === selectedRegion) || regions[0]

  const handleRefresh = () => {
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 1500)
  }

  const getLevelColor = (level: AllergenData["level"]) => {
    switch (level) {
      case "low":
        return "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
      case "moderate":
        return "bg-amber-500/10 text-amber-600 border-amber-500/20"
      case "high":
        return "bg-rose-500/10 text-rose-600 border-rose-500/20"
      case "very-high":
        return "bg-red-500/10 text-red-600 border-red-500/20"
    }
  }

  const getLevelBg = (level: AllergenData["level"]) => {
    switch (level) {
      case "low":
        return "from-emerald-500 to-emerald-600"
      case "moderate":
        return "from-amber-500 to-amber-600"
      case "high":
        return "from-rose-500 to-rose-600"
      case "very-high":
        return "from-red-500 to-red-600"
    }
  }

  const getTrendIcon = (trend: AllergenData["trend"]) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-3 h-3 text-rose-500" />
      case "down":
        return <TrendingDown className="w-3 h-3 text-emerald-500" />
      case "stable":
        return <Minus className="w-3 h-3 text-muted-foreground" />
    }
  }

  const getRiskColor = (risk: RegionData["riskLevel"]) => {
    switch (risk) {
      case "low":
        return "text-emerald-500"
      case "moderate":
        return "text-amber-500"
      case "high":
        return "text-rose-500"
    }
  }

  // Check if user has personal allergies matching current conditions
  const personalRiskAllergens = allergenData.filter(
    (a) =>
      personalAllergens.some((p) => a.name.toLowerCase().includes(p.toLowerCase())) &&
      (a.level === "high" || a.level === "very-high")
  )

  return (
    <section id="allergy-cloud" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-violet-500/5 to-background" />

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 -left-32 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{
            background: "radial-gradient(circle, rgb(139, 92, 246) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{
            background: "radial-gradient(circle, rgb(20, 184, 166) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 text-sm font-medium mb-6">
            <Cloud className="w-4 h-4" />
            <span>Community Health Data</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Allergy Intelligence Cloud
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Real-time allergen monitoring powered by community data. Stay informed about regional 
            allergy conditions and personalized risk assessments.
          </p>
        </div>

        {/* Personal Alert */}
        {personalRiskAllergens.length > 0 && (
          <div className="max-w-4xl mx-auto mb-8 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 animate-fade-in">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-rose-500/20 flex items-center justify-center shrink-0 animate-pulse">
                <AlertTriangle className="w-5 h-5 text-rose-500" />
              </div>
              <div>
                <h4 className="font-semibold text-rose-600 dark:text-rose-400 mb-1">
                  Personal Allergy Alert
                </h4>
                <p className="text-sm text-muted-foreground">
                  High levels detected for allergens you are sensitive to:{" "}
                  <span className="font-medium text-foreground">
                    {personalRiskAllergens.map((a) => a.name).join(", ")}
                  </span>
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Region Selector & Info */}
            <div className="space-y-4">
              {/* Region Card */}
              <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    Your Region
                  </h3>
                  <Button
                    onClick={handleRefresh}
                    variant="ghost"
                    size="sm"
                    disabled={isLoading}
                    className="h-8"
                  >
                    <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
                  </Button>
                </div>

                {/* Region Selector */}
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {regions.map((region) => (
                    <button
                      key={region.name}
                      onClick={() => setSelectedRegion(region.name)}
                      className={`p-3 rounded-xl text-left transition-all duration-200 ${
                        selectedRegion === region.name
                          ? "bg-primary/10 border-2 border-primary"
                          : "bg-muted/30 border-2 border-transparent hover:bg-muted/50"
                      }`}
                    >
                      <p className="font-medium text-foreground text-sm">{region.name}</p>
                      <p className={`text-xs ${getRiskColor(region.riskLevel)}`}>
                        {region.riskLevel.charAt(0).toUpperCase() + region.riskLevel.slice(1)} Risk
                      </p>
                    </button>
                  ))}
                </div>

                {/* Current Region Info */}
                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-muted/30">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Risk Level</span>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(
                          currentRegion.riskLevel === "high"
                            ? "high"
                            : currentRegion.riskLevel === "moderate"
                            ? "moderate"
                            : "low"
                        )}`}
                      >
                        {currentRegion.riskLevel.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-foreground">{currentRegion.forecast}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-muted/30">
                    <p className="text-sm text-muted-foreground mb-2">Top Allergens</p>
                    <div className="flex flex-wrap gap-2">
                      {currentRegion.topAllergens.map((allergen) => (
                        <span
                          key={allergen}
                          className="px-2 py-1 rounded-full text-xs font-medium bg-violet-500/10 text-violet-600 border border-violet-500/20"
                        >
                          {allergen}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Weather Card */}
              <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6">
                <h3 className="font-semibold text-foreground mb-4">Weather Conditions</h3>
                <div className="grid grid-cols-3 gap-3">
                  <div className="text-center p-3 rounded-xl bg-muted/30">
                    <Thermometer className="w-5 h-5 mx-auto text-amber-500 mb-1" />
                    <p className="text-lg font-bold text-foreground">72F</p>
                    <p className="text-xs text-muted-foreground">Temp</p>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-muted/30">
                    <Droplets className="w-5 h-5 mx-auto text-cyan-500 mb-1" />
                    <p className="text-lg font-bold text-foreground">65%</p>
                    <p className="text-xs text-muted-foreground">Humidity</p>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-muted/30">
                    <Wind className="w-5 h-5 mx-auto text-violet-500 mb-1" />
                    <p className="text-lg font-bold text-foreground">8mph</p>
                    <p className="text-xs text-muted-foreground">Wind</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Allergen Grid */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm overflow-hidden">
                <div className="p-6 border-b border-border/50">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground">Live Allergen Levels</h3>
                      <p className="text-sm text-muted-foreground">
                        Community-reported data from {selectedRegion}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-xs font-medium text-emerald-500">LIVE</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    {allergenData.map((allergen, index) => {
                      const Icon = allergen.icon
                      const isPersonalRisk = personalAllergens.some((p) =>
                        allergen.name.toLowerCase().includes(p.toLowerCase())
                      )

                      return (
                        <div
                          key={allergen.name}
                          className={`relative overflow-hidden rounded-xl border p-4 transition-all duration-300 hover:border-primary/30 ${
                            isPersonalRisk && (allergen.level === "high" || allergen.level === "very-high")
                              ? "border-rose-500/50 bg-rose-500/5"
                              : "border-border/50 bg-muted/20"
                          }`}
                          style={{ animationDelay: `${index * 50}ms` }}
                        >
                          {isPersonalRisk && (
                            <div className="absolute top-2 right-2">
                              <AlertTriangle className="w-4 h-4 text-rose-500" />
                            </div>
                          )}

                          <div className="flex items-start gap-3">
                            <div
                              className={`w-10 h-10 rounded-lg bg-gradient-to-br ${getLevelBg(
                                allergen.level
                              )} flex items-center justify-center`}
                            >
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <h4 className="font-medium text-foreground">{allergen.name}</h4>
                                <div className="flex items-center gap-1">
                                  {getTrendIcon(allergen.trend)}
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <span
                                  className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getLevelColor(
                                    allergen.level
                                  )}`}
                                >
                                  {allergen.level.toUpperCase()}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  {allergen.count} reports
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Level Bar */}
                          <div className="mt-3 h-1.5 rounded-full bg-muted overflow-hidden">
                            <div
                              className={`h-full bg-gradient-to-r ${getLevelBg(allergen.level)} transition-all duration-500`}
                              style={{
                                width:
                                  allergen.level === "low"
                                    ? "25%"
                                    : allergen.level === "moderate"
                                    ? "50%"
                                    : allergen.level === "high"
                                    ? "75%"
                                    : "100%",
                              }}
                            />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Legend */}
                <div className="px-6 py-4 border-t border-border/50 bg-muted/30">
                  <div className="flex flex-wrap items-center gap-4 text-xs">
                    <span className="text-muted-foreground">Levels:</span>
                    {[
                      { level: "low", label: "Low" },
                      { level: "moderate", label: "Moderate" },
                      { level: "high", label: "High" },
                      { level: "very-high", label: "Very High" },
                    ].map((item) => (
                      <div key={item.level} className="flex items-center gap-1">
                        <div
                          className={`w-2 h-2 rounded-full bg-gradient-to-r ${getLevelBg(
                            item.level as AllergenData["level"]
                          )}`}
                        />
                        <span className="text-muted-foreground">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Community Stats */}
              <div className="grid sm:grid-cols-3 gap-4 mt-4">
                {[
                  { label: "Active Reports", value: "2,847", icon: Activity },
                  { label: "Contributors", value: "1,256", icon: Cloud },
                  { label: "Accuracy", value: "94.2%", icon: Activity },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm p-4 text-center"
                  >
                    <div className="w-10 h-10 mx-auto rounded-lg bg-violet-500/10 flex items-center justify-center mb-2">
                      <stat.icon className="w-5 h-5 text-violet-500" />
                    </div>
                    <p className="text-xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
