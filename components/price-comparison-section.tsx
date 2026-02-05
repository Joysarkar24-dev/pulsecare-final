"use client"

import { useState } from "react"
import {
  Search,
  ShoppingCart,
  TrendingDown,
  MapPin,
  Star,
  ExternalLink,
  Check,
  AlertCircle,
  Package,
  Truck,
  Shield,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface Pharmacy {
  id: number
  name: string
  price: number
  originalPrice: number
  location: string
  distance: string
  rating: number
  delivery: boolean
  verified: boolean
  inStock: boolean
  deliveryTime?: string
}

interface Medicine {
  name: string
  dosage: string
  quantity: string
  pharmacies: Pharmacy[]
}

export function PriceComparisonSection() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [searchResult, setSearchResult] = useState<Medicine | null>(null)
  const [selectedPharmacy, setSelectedPharmacy] = useState<number | null>(null)

  const demoResults: Medicine = {
    name: "Metformin HCL",
    dosage: "500mg",
    quantity: "60 tablets",
    pharmacies: [
      {
        id: 1,
        name: "MedPlus Pharmacy",
        price: 8.99,
        originalPrice: 15.99,
        location: "Downtown",
        distance: "0.8 mi",
        rating: 4.8,
        delivery: true,
        verified: true,
        inStock: true,
        deliveryTime: "Same day",
      },
      {
        id: 2,
        name: "HealthMart",
        price: 9.49,
        originalPrice: 14.99,
        location: "Midtown",
        distance: "1.2 mi",
        rating: 4.6,
        delivery: true,
        verified: true,
        inStock: true,
        deliveryTime: "Next day",
      },
      {
        id: 3,
        name: "CareRx Online",
        price: 7.99,
        originalPrice: 18.99,
        location: "Online",
        distance: "Delivery",
        rating: 4.9,
        delivery: true,
        verified: true,
        inStock: true,
        deliveryTime: "2-3 days",
      },
      {
        id: 4,
        name: "Local Pharmacy",
        price: 12.99,
        originalPrice: 12.99,
        location: "Westside",
        distance: "2.1 mi",
        rating: 4.4,
        delivery: false,
        verified: true,
        inStock: true,
      },
      {
        id: 5,
        name: "QuickMeds",
        price: 10.99,
        originalPrice: 16.99,
        location: "Eastside",
        distance: "1.8 mi",
        rating: 4.7,
        delivery: true,
        verified: false,
        inStock: false,
      },
    ],
  }

  const handleSearch = () => {
    if (!searchQuery.trim()) return
    setIsSearching(true)
    setTimeout(() => {
      setSearchResult(demoResults)
      setIsSearching(false)
    }, 1500)
  }

  const lowestPrice = searchResult
    ? Math.min(...searchResult.pharmacies.filter((p) => p.inStock).map((p) => p.price))
    : 0

  const totalSavings = searchResult
    ? searchResult.pharmacies
        .filter((p) => p.inStock)
        .reduce((acc, p) => acc + (p.originalPrice - p.price), 0) /
      searchResult.pharmacies.filter((p) => p.inStock).length
    : 0

  return (
    <section id="price-compare" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-amber-500/5 to-background" />

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 -left-32 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{
            background: "radial-gradient(circle, rgb(245, 158, 11) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{
            background: "radial-gradient(circle, rgb(16, 185, 129) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 text-sm font-medium mb-6">
            <TrendingDown className="w-4 h-4" />
            <span>Smart Price Comparison</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Shop Cheaply, Save More
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Instantly compare prices across pharmacies worldwide. Find the best deals on your medications 
            and save up to 70% on prescription costs.
          </p>
        </div>

        {/* Search Box */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  placeholder="Search for any medication (e.g., Metformin, Lipitor, Amoxicillin)"
                  className="pl-12 h-14 text-lg rounded-xl bg-card/80 border-border/50 focus:border-primary/50"
                />
              </div>
              <Button
                onClick={handleSearch}
                disabled={isSearching}
                className="h-14 px-8 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white font-medium"
              >
                {isSearching ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Search className="w-5 h-5 mr-2" />
                    Compare
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Quick Search Tags */}
          <div className="flex flex-wrap gap-2 mt-4 justify-center">
            <span className="text-sm text-muted-foreground">Popular:</span>
            {["Metformin", "Lisinopril", "Atorvastatin", "Omeprazole"].map((med) => (
              <button
                key={med}
                onClick={() => {
                  setSearchQuery(med)
                  setIsSearching(true)
                  setTimeout(() => {
                    setSearchResult(demoResults)
                    setIsSearching(false)
                  }, 1500)
                }}
                className="px-3 py-1 text-sm rounded-full bg-muted/50 text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
              >
                {med}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {searchResult && (
          <div className="max-w-4xl mx-auto animate-fade-in">
            {/* Medicine Info Header */}
            <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-foreground">{searchResult.name}</h3>
                  <p className="text-muted-foreground">
                    {searchResult.dosage} • {searchResult.quantity}
                  </p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Lowest Price</p>
                    <p className="text-3xl font-bold text-emerald-500">${lowestPrice.toFixed(2)}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Avg. Savings</p>
                    <p className="text-2xl font-bold text-amber-500">${totalSavings.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Pharmacy List */}
            <div className="space-y-4">
              {searchResult.pharmacies
                .sort((a, b) => a.price - b.price)
                .map((pharmacy, index) => {
                  const isLowest = pharmacy.price === lowestPrice && pharmacy.inStock
                  const savings = pharmacy.originalPrice - pharmacy.price
                  const savingsPercent = Math.round((savings / pharmacy.originalPrice) * 100)

                  return (
                    <div
                      key={pharmacy.id}
                      onClick={() => setSelectedPharmacy(pharmacy.id)}
                      className={`relative overflow-hidden rounded-xl border transition-all duration-300 cursor-pointer ${
                        selectedPharmacy === pharmacy.id
                          ? "border-primary bg-primary/5"
                          : isLowest
                          ? "border-emerald-500/50 bg-emerald-500/5"
                          : "border-border/50 bg-card/80 hover:border-primary/30"
                      } ${!pharmacy.inStock ? "opacity-60" : ""}`}
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      {isLowest && (
                        <div className="absolute top-0 right-0 px-3 py-1 bg-emerald-500 text-white text-xs font-medium rounded-bl-lg">
                          Best Price
                        </div>
                      )}

                      <div className="p-5">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          {/* Pharmacy Info */}
                          <div className="flex items-start gap-4">
                            <div
                              className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                                isLowest
                                  ? "bg-emerald-500/10"
                                  : "bg-muted"
                              }`}
                            >
                              <Package
                                className={`w-6 h-6 ${
                                  isLowest ? "text-emerald-500" : "text-muted-foreground"
                                }`}
                              />
                            </div>
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="font-semibold text-foreground">{pharmacy.name}</h4>
                                {pharmacy.verified && (
                                  <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-600 text-xs">
                                    <Shield className="w-3 h-3" />
                                    Verified
                                  </div>
                                )}
                              </div>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {pharmacy.location} • {pharmacy.distance}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                                  {pharmacy.rating}
                                </span>
                              </div>
                              <div className="flex items-center gap-3 mt-2">
                                {pharmacy.delivery && (
                                  <span className="flex items-center gap-1 text-xs text-emerald-600">
                                    <Truck className="w-3 h-3" />
                                    {pharmacy.deliveryTime}
                                  </span>
                                )}
                                {!pharmacy.inStock && (
                                  <span className="flex items-center gap-1 text-xs text-rose-500">
                                    <AlertCircle className="w-3 h-3" />
                                    Out of stock
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Price and Action */}
                          <div className="flex items-center gap-6 sm:text-right">
                            <div>
                              {savings > 0 && (
                                <div className="flex items-center gap-2 justify-end mb-1">
                                  <span className="text-sm text-muted-foreground line-through">
                                    ${pharmacy.originalPrice.toFixed(2)}
                                  </span>
                                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 text-xs font-medium">
                                    Save {savingsPercent}%
                                  </span>
                                </div>
                              )}
                              <p
                                className={`text-2xl font-bold ${
                                  isLowest ? "text-emerald-500" : "text-foreground"
                                }`}
                              >
                                ${pharmacy.price.toFixed(2)}
                              </p>
                            </div>
                            <Button
                              disabled={!pharmacy.inStock}
                              className={`rounded-xl ${
                                isLowest
                                  ? "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white"
                                  : "bg-transparent"
                              }`}
                              variant={isLowest ? "default" : "outline"}
                            >
                              {pharmacy.inStock ? (
                                <>
                                  <ShoppingCart className="w-4 h-4 mr-2" />
                                  Order
                                </>
                              ) : (
                                "Unavailable"
                              )}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
            </div>

            {/* Info Banner */}
            <div className="mt-8 p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center shrink-0">
                  <Shield className="w-5 h-5 text-cyan-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Safe & Verified Sources</h4>
                  <p className="text-sm text-muted-foreground">
                    All listed pharmacies are verified and licensed. We compare prices from over 75,000 
                    pharmacies worldwide to ensure you get the best deal safely.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!searchResult && !isSearching && (
          <div className="max-w-4xl mx-auto">
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                {
                  icon: Search,
                  title: "Search Any Medicine",
                  description: "Enter the name of your prescription or OTC medication",
                },
                {
                  icon: TrendingDown,
                  title: "Compare Prices Instantly",
                  description: "See prices from local and online pharmacies side by side",
                },
                {
                  icon: ShoppingCart,
                  title: "Order & Save",
                  description: "Choose the best deal and order directly or visit in-store",
                },
              ].map((item, index) => (
                <div
                  key={item.title}
                  className="relative overflow-hidden rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm p-6 text-center"
                >
                  <div className="w-14 h-14 mx-auto rounded-xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 flex items-center justify-center mb-4">
                    <item.icon className="w-7 h-7 text-amber-500" />
                  </div>
                  <div className="absolute top-4 left-4 w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 font-bold text-sm">
                    {index + 1}
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
