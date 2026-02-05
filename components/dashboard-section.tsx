"use client"

import { useState } from "react"
import {
  Activity,
  Bell,
  Calendar,
  CheckCircle2,
  Clock,
  Pill,
  Plus,
  Sun,
  Sunset,
  Moon,
  X,
  Utensils,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface Medicine {
  id: number
  name: string
  slot: "Morning" | "Evening" | "Night"
  meal: "Before Food" | "After Food"
  taken: boolean
}

export function DashboardSection() {
  const [medicines, setMedicines] = useState<Medicine[]>([
    { id: 1, name: "Vitamin D3", slot: "Morning", meal: "After Food", taken: true },
    { id: 2, name: "Omega-3", slot: "Morning", meal: "After Food", taken: false },
    { id: 3, name: "Magnesium", slot: "Evening", meal: "Before Food", taken: false },
    { id: 4, name: "Melatonin", slot: "Night", meal: "Before Food", taken: false },
  ])
  const [newMed, setNewMed] = useState({ name: "", slot: "Morning", meal: "After Food" })
  const [showAddForm, setShowAddForm] = useState(false)

  const takenCount = medicines.filter((m) => m.taken).length
  const adherenceRate = Math.round((takenCount / medicines.length) * 100) || 0

  const addMedicine = () => {
    if (!newMed.name) return
    setMedicines([
      ...medicines,
      {
        id: Date.now(),
        name: newMed.name,
        slot: newMed.slot as Medicine["slot"],
        meal: newMed.meal as Medicine["meal"],
        taken: false,
      },
    ])
    setNewMed({ name: "", slot: "Morning", meal: "After Food" })
    setShowAddForm(false)
  }

  const toggleTaken = (id: number) => {
    setMedicines(
      medicines.map((m) => (m.id === id ? { ...m, taken: !m.taken } : m))
    )
  }

  const removeMedicine = (id: number) => {
    setMedicines(medicines.filter((m) => m.id !== id))
  }

  const slots = [
    { key: "Morning", icon: Sun, color: "amber" },
    { key: "Evening", icon: Sunset, color: "orange" },
    { key: "Night", icon: Moon, color: "indigo" },
  ] as const

  return (
    <section id="dashboard" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Activity className="w-4 h-4" />
            <span>Your Health Dashboard</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Health Overview
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Track your daily medication, monitor adherence, and stay on top of your health routine.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Stats Cards */}
          <div className="lg:col-span-3 grid sm:grid-cols-3 gap-4">
            {/* Adherence Card */}
            <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6 group hover:border-primary/30 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-full blur-2xl" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center shadow-lg">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Adherence Rate</h4>
                    <p className="text-2xl font-bold text-foreground">{adherenceRate}%</p>
                  </div>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-teal-500 transition-all duration-500"
                    style={{ width: `${adherenceRate}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  {takenCount} of {medicines.length} medicines taken today
                </p>
              </div>
            </div>

            {/* Alerts Card */}
            <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6 group hover:border-amber-500/30 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-500/10 to-transparent rounded-full blur-2xl" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg">
                    <Bell className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Active Alerts</h4>
                    <p className="text-2xl font-bold text-foreground">2</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 text-xs rounded-full bg-amber-500/10 text-amber-600 border border-amber-500/20">
                    Pollen Alert
                  </span>
                  <span className="px-2 py-1 text-xs rounded-full bg-rose-500/10 text-rose-600 border border-rose-500/20">
                    Low Stock
                  </span>
                </div>
              </div>
            </div>

            {/* Appointments Card */}
            <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6 group hover:border-teal-500/30 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-teal-500/10 to-transparent rounded-full blur-2xl" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center shadow-lg">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Next Appointment</h4>
                    <p className="text-lg font-bold text-foreground">Dr. Smith</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>Tomorrow, 10:00 AM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Medicine Regimen */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg">
                    <Pill className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">Daily Medication</h3>
                    <p className="text-sm text-muted-foreground">Your medication schedule</p>
                  </div>
                </div>
                <Button
                  onClick={() => setShowAddForm(!showAddForm)}
                  variant={showAddForm ? "outline" : "default"}
                  size="sm"
                  className={showAddForm ? "bg-transparent" : "bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-white"}
                >
                  {showAddForm ? (
                    <>
                      <X className="w-4 h-4 mr-1" />
                      Cancel
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 mr-1" />
                      Add Medicine
                    </>
                  )}
                </Button>
              </div>

              {/* Add Medicine Form */}
              {showAddForm && (
                <div className="p-6 border-b border-border/50 bg-muted/30 animate-slide-up">
                  <div className="grid sm:grid-cols-4 gap-4">
                    <div className="sm:col-span-2 space-y-2">
                      <Label className="text-sm text-muted-foreground">Medicine Name</Label>
                      <Input
                        value={newMed.name}
                        onChange={(e) => setNewMed({ ...newMed, name: e.target.value })}
                        placeholder="e.g., Paracetamol"
                        className="bg-background/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm text-muted-foreground">Time of Day</Label>
                      <Select
                        value={newMed.slot}
                        onValueChange={(v) => setNewMed({ ...newMed, slot: v })}
                      >
                        <SelectTrigger className="bg-background/50">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Morning">Morning</SelectItem>
                          <SelectItem value="Evening">Evening</SelectItem>
                          <SelectItem value="Night">Night</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm text-muted-foreground">Meal Relation</Label>
                      <Select
                        value={newMed.meal}
                        onValueChange={(v) => setNewMed({ ...newMed, meal: v })}
                      >
                        <SelectTrigger className="bg-background/50">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Before Food">Before Food</SelectItem>
                          <SelectItem value="After Food">After Food</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button
                    onClick={addMedicine}
                    className="mt-4 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-white"
                  >
                    Add to Regimen
                  </Button>
                </div>
              )}

              {/* Time Slots */}
              <div className="p-6">
                <div className="grid md:grid-cols-3 gap-6">
                  {slots.map(({ key, icon: Icon, color }) => {
                    const slotMeds = medicines.filter((m) => m.slot === key)
                    return (
                      <div key={key} className="space-y-3">
                        <div className="flex items-center gap-2">
                          <div className={`w-8 h-8 rounded-lg bg-${color}-500/10 flex items-center justify-center`}>
                            <Icon className={`w-4 h-4 text-${color}-500`} />
                          </div>
                          <span className="font-medium text-foreground">{key}</span>
                          <span className="text-xs text-muted-foreground">
                            ({slotMeds.length})
                          </span>
                        </div>
                        <div className="space-y-2">
                          {slotMeds.length === 0 ? (
                            <p className="text-sm text-muted-foreground italic py-3">
                              No medicines scheduled
                            </p>
                          ) : (
                            slotMeds.map((med) => (
                              <div
                                key={med.id}
                                className={`group relative flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 ${
                                  med.taken
                                    ? "bg-emerald-500/5 border-emerald-500/20"
                                    : "bg-muted/30 border-border/50 hover:border-primary/30"
                                }`}
                              >
                                <button
                                  onClick={() => toggleTaken(med.id)}
                                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                                    med.taken
                                      ? "bg-emerald-500 border-emerald-500"
                                      : "border-muted-foreground/30 hover:border-primary"
                                  }`}
                                >
                                  {med.taken && (
                                    <CheckCircle2 className="w-4 h-4 text-white" />
                                  )}
                                </button>
                                <div className="flex-1 min-w-0">
                                  <p
                                    className={`font-medium truncate ${
                                      med.taken
                                        ? "text-muted-foreground line-through"
                                        : "text-foreground"
                                    }`}
                                  >
                                    {med.name}
                                  </p>
                                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <Utensils className="w-3 h-3" />
                                    <span>{med.meal}</span>
                                  </div>
                                </div>
                                <button
                                  onClick={() => removeMedicine(med.id)}
                                  className="opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all duration-200"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
