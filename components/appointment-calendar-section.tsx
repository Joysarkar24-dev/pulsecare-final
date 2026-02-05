"use client"

import { useState } from "react"
import {
  Calendar,
  Clock,
  Plus,
  ChevronLeft,
  ChevronRight,
  Video,
  MapPin,
  User,
  Bell,
  X,
  Check,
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

interface Appointment {
  id: number
  title: string
  doctor: string
  type: "video" | "in-person"
  date: Date
  time: string
  location?: string
  color: string
}

export function AppointmentCalendarSection() {
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 0, 15)) // January 2026
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newAppointment, setNewAppointment] = useState({
    title: "",
    doctor: "",
    type: "video",
    time: "09:00",
  })

  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: 1,
      title: "Annual Checkup",
      doctor: "Dr. Sarah Smith",
      type: "in-person",
      date: new Date(2026, 0, 15),
      time: "10:00 AM",
      location: "MedCenter Downtown",
      color: "cyan",
    },
    {
      id: 2,
      title: "Cardiology Follow-up",
      doctor: "Dr. James Wilson",
      type: "video",
      date: new Date(2026, 0, 18),
      time: "2:30 PM",
      color: "violet",
    },
    {
      id: 3,
      title: "Blood Test Results",
      doctor: "Dr. Emily Chen",
      type: "video",
      date: new Date(2026, 0, 22),
      time: "11:00 AM",
      color: "emerald",
    },
    {
      id: 4,
      title: "Dermatology Consult",
      doctor: "Dr. Michael Brown",
      type: "in-person",
      date: new Date(2026, 0, 28),
      time: "3:00 PM",
      location: "Skin Health Clinic",
      color: "amber",
    },
  ])

  const daysInMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0
  ).getDate()

  const firstDayOfMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1
  ).getDay()

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ]

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  const getAppointmentsForDate = (day: number) => {
    return appointments.filter(
      (apt) =>
        apt.date.getDate() === day &&
        apt.date.getMonth() === currentMonth.getMonth() &&
        apt.date.getFullYear() === currentMonth.getFullYear()
    )
  }

  const handlePrevMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1)
    )
  }

  const handleNextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)
    )
  }

  const handleAddAppointment = () => {
    if (!selectedDate || !newAppointment.title || !newAppointment.doctor) return

    const colors = ["cyan", "violet", "emerald", "amber", "rose"]
    const newApt: Appointment = {
      id: Date.now(),
      title: newAppointment.title,
      doctor: newAppointment.doctor,
      type: newAppointment.type as "video" | "in-person",
      date: selectedDate,
      time: newAppointment.time,
      color: colors[Math.floor(Math.random() * colors.length)],
    }

    setAppointments([...appointments, newApt])
    setNewAppointment({ title: "", doctor: "", type: "video", time: "09:00" })
    setShowAddForm(false)
  }

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; border: string; text: string }> = {
      cyan: { bg: "bg-cyan-500/10", border: "border-cyan-500/30", text: "text-cyan-600" },
      violet: { bg: "bg-violet-500/10", border: "border-violet-500/30", text: "text-violet-600" },
      emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/30", text: "text-emerald-600" },
      amber: { bg: "bg-amber-500/10", border: "border-amber-500/30", text: "text-amber-600" },
      rose: { bg: "bg-rose-500/10", border: "border-rose-500/30", text: "text-rose-600" },
    }
    return colors[color] || colors.cyan
  }

  const selectedDateAppointments = selectedDate
    ? getAppointmentsForDate(selectedDate.getDate())
    : []

  const upcomingAppointments = appointments
    .filter((apt) => apt.date >= new Date())
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, 3)

  return (
    <section id="calendar" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-teal-500/5 to-background" />

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/3 -right-32 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{
            background: "radial-gradient(circle, rgb(20, 184, 166) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-600 dark:text-teal-400 text-sm font-medium mb-6">
            <Calendar className="w-4 h-4" />
            <span>Smart Scheduling</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Appointment Calendar
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Manage all your medical appointments in one place. Schedule video consultations 
            or in-person visits with smart reminders.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Calendar */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm overflow-hidden">
                {/* Calendar Header */}
                <div className="flex items-center justify-between p-6 border-b border-border/50">
                  <h3 className="text-xl font-semibold text-foreground">
                    {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                  </h3>
                  <div className="flex items-center gap-2">
                    <Button
                      onClick={handlePrevMonth}
                      variant="outline"
                      size="icon"
                      className="h-9 w-9 rounded-lg bg-transparent"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <Button
                      onClick={handleNextMonth}
                      variant="outline"
                      size="icon"
                      className="h-9 w-9 rounded-lg bg-transparent"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Day Names */}
                <div className="grid grid-cols-7 border-b border-border/50">
                  {dayNames.map((day) => (
                    <div
                      key={day}
                      className="p-3 text-center text-sm font-medium text-muted-foreground"
                    >
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7">
                  {/* Empty cells for days before the first day of month */}
                  {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                    <div key={`empty-${i}`} className="aspect-square p-2 border-b border-r border-border/30" />
                  ))}

                  {/* Days of the month */}
                  {Array.from({ length: daysInMonth }).map((_, i) => {
                    const day = i + 1
                    const dayAppointments = getAppointmentsForDate(day)
                    const isSelected =
                      selectedDate?.getDate() === day &&
                      selectedDate?.getMonth() === currentMonth.getMonth()
                    const isToday =
                      day === 15 && currentMonth.getMonth() === 0 && currentMonth.getFullYear() === 2026

                    return (
                      <button
                        key={day}
                        onClick={() =>
                          setSelectedDate(
                            new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
                          )
                        }
                        className={`aspect-square p-2 border-b border-r border-border/30 text-left transition-all duration-200 hover:bg-primary/5 ${
                          isSelected ? "bg-primary/10" : ""
                        }`}
                      >
                        <div className="h-full flex flex-col">
                          <span
                            className={`text-sm font-medium ${
                              isToday
                                ? "w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center"
                                : "text-foreground"
                            }`}
                          >
                            {day}
                          </span>
                          <div className="flex-1 mt-1 space-y-1">
                            {dayAppointments.slice(0, 2).map((apt) => {
                              const colors = getColorClasses(apt.color)
                              return (
                                <div
                                  key={apt.id}
                                  className={`hidden sm:block text-xs px-1.5 py-0.5 rounded truncate ${colors.bg} ${colors.text}`}
                                >
                                  {apt.time.split(" ")[0]}
                                </div>
                              )
                            })}
                            {dayAppointments.length > 2 && (
                              <div className="hidden sm:block text-xs text-muted-foreground px-1">
                                +{dayAppointments.length - 2} more
                              </div>
                            )}
                            {dayAppointments.length > 0 && (
                              <div className="sm:hidden flex gap-0.5">
                                {dayAppointments.map((apt) => (
                                  <div
                                    key={apt.id}
                                    className={`w-1.5 h-1.5 rounded-full bg-${apt.color}-500`}
                                  />
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              {/* Selected Date Details */}
              {selectedDate && (
                <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6 animate-fade-in">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-foreground">
                      {selectedDate.toLocaleDateString("en-US", {
                        weekday: "long",
                        month: "short",
                        day: "numeric",
                      })}
                    </h3>
                    <Button
                      onClick={() => setShowAddForm(true)}
                      size="sm"
                      className="rounded-lg bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-white"
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Add
                    </Button>
                  </div>

                  {selectedDateAppointments.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-6">
                      No appointments scheduled
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {selectedDateAppointments.map((apt) => {
                        const colors = getColorClasses(apt.color)
                        return (
                          <div
                            key={apt.id}
                            className={`p-4 rounded-xl border ${colors.border} ${colors.bg}`}
                          >
                            <div className="flex items-start justify-between mb-2">
                              <h4 className={`font-medium ${colors.text}`}>{apt.title}</h4>
                              {apt.type === "video" ? (
                                <Video className={`w-4 h-4 ${colors.text}`} />
                              ) : (
                                <MapPin className={`w-4 h-4 ${colors.text}`} />
                              )}
                            </div>
                            <div className="space-y-1 text-sm text-muted-foreground">
                              <div className="flex items-center gap-2">
                                <User className="w-3 h-3" />
                                <span>{apt.doctor}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Clock className="w-3 h-3" />
                                <span>{apt.time}</span>
                              </div>
                              {apt.location && (
                                <div className="flex items-center gap-2">
                                  <MapPin className="w-3 h-3" />
                                  <span>{apt.location}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Upcoming Appointments */}
              <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Bell className="w-5 h-5 text-teal-500" />
                  <h3 className="font-semibold text-foreground">Upcoming</h3>
                </div>

                <div className="space-y-3">
                  {upcomingAppointments.map((apt) => {
                    const colors = getColorClasses(apt.color)
                    return (
                      <div
                        key={apt.id}
                        className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer"
                        onClick={() => setSelectedDate(apt.date)}
                      >
                        <div
                          className={`w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center`}
                        >
                          {apt.type === "video" ? (
                            <Video className={`w-5 h-5 ${colors.text}`} />
                          ) : (
                            <MapPin className={`w-5 h-5 ${colors.text}`} />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground text-sm truncate">
                            {apt.title}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {apt.date.toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                            })}{" "}
                            at {apt.time}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm p-4 text-center">
                  <p className="text-2xl font-bold text-foreground">{appointments.length}</p>
                  <p className="text-xs text-muted-foreground">Total Appointments</p>
                </div>
                <div className="rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm p-4 text-center">
                  <p className="text-2xl font-bold text-teal-500">
                    {appointments.filter((a) => a.type === "video").length}
                  </p>
                  <p className="text-xs text-muted-foreground">Video Calls</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Appointment Modal */}
      {showAddForm && selectedDate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowAddForm(false)}
          />
          <div className="relative w-full max-w-md rounded-2xl border border-border/50 bg-card p-6 shadow-2xl animate-scale-in">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-foreground">New Appointment</h3>
              <button
                onClick={() => setShowAddForm(false)}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Appointment Title</Label>
                <Input
                  value={newAppointment.title}
                  onChange={(e) =>
                    setNewAppointment({ ...newAppointment, title: e.target.value })
                  }
                  placeholder="e.g., Annual Checkup"
                />
              </div>

              <div className="space-y-2">
                <Label>Doctor Name</Label>
                <Input
                  value={newAppointment.doctor}
                  onChange={(e) =>
                    setNewAppointment({ ...newAppointment, doctor: e.target.value })
                  }
                  placeholder="e.g., Dr. Smith"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Type</Label>
                  <Select
                    value={newAppointment.type}
                    onValueChange={(v) =>
                      setNewAppointment({ ...newAppointment, type: v })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="video">Video Call</SelectItem>
                      <SelectItem value="in-person">In-Person</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Time</Label>
                  <Input
                    type="time"
                    value={newAppointment.time}
                    onChange={(e) =>
                      setNewAppointment({ ...newAppointment, time: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="p-3 rounded-lg bg-muted/50 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4 inline mr-2" />
                {selectedDate.toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>

              <Button
                onClick={handleAddAppointment}
                className="w-full rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-white"
              >
                <Check className="w-4 h-4 mr-2" />
                Schedule Appointment
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
