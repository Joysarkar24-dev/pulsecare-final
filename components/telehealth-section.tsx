"use client"

import { useState } from "react"
import {
  Video,
  Mic,
  MicOff,
  VideoOff,
  Phone,
  MessageSquare,
  Star,
  Clock,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface Doctor {
  id: number
  name: string
  specialty: string
  status: "online" | "busy" | "offline"
  rating: number
  waitTime?: number
  image: string
}

export function TelehealthSection() {
  const [isCallActive, setIsCallActive] = useState(false)
  const [activeDoctor, setActiveDoctor] = useState<Doctor | null>(null)
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOff, setIsVideoOff] = useState(false)

  const doctors: Doctor[] = [
    {
      id: 1,
      name: "Dr. Sarah Smith",
      specialty: "General Physician",
      status: "online",
      rating: 4.9,
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      id: 2,
      name: "Dr. James Wilson",
      specialty: "Cardiologist",
      status: "busy",
      rating: 4.8,
      waitTime: 5,
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      id: 3,
      name: "Dr. Emily Chen",
      specialty: "Dermatologist",
      status: "online",
      rating: 4.7,
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      id: 4,
      name: "Dr. Michael Brown",
      specialty: "Neurologist",
      status: "offline",
      rating: 4.9,
      image: "/placeholder.svg?height=80&width=80",
    },
  ]

  const startCall = (doctor: Doctor) => {
    setActiveDoctor(doctor)
    setIsCallActive(true)
  }

  const endCall = () => {
    setIsCallActive(false)
    setActiveDoctor(null)
    setIsMuted(false)
    setIsVideoOff(false)
  }

  const getStatusColor = (status: Doctor["status"]) => {
    switch (status) {
      case "online":
        return "bg-emerald-500"
      case "busy":
        return "bg-amber-500"
      case "offline":
        return "bg-slate-400"
    }
  }

  const getStatusText = (status: Doctor["status"]) => {
    switch (status) {
      case "online":
        return "Online"
      case "busy":
        return "In Session"
      case "offline":
        return "Offline"
    }
  }

  return (
    <section id="telehealth" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 via-background to-background" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Video className="w-4 h-4" />
            <span>Video Consultations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Live Video Consultation
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Connect with verified specialists in seconds. Real-time WebRTC-powered video calls 
            directly from your dashboard.
          </p>
        </div>

        {/* Doctor Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {doctors.map((doctor) => (
            <div
              key={doctor.id}
              className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-xl"
            >
              {/* Status Badge */}
              <div className="absolute top-4 right-4">
                <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium ${
                  doctor.status === "online"
                    ? "bg-emerald-500/10 text-emerald-600"
                    : doctor.status === "busy"
                    ? "bg-amber-500/10 text-amber-600"
                    : "bg-slate-500/10 text-slate-500"
                }`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${getStatusColor(doctor.status)} ${
                    doctor.status === "online" ? "animate-pulse" : ""
                  }`} />
                  {getStatusText(doctor.status)}
                </div>
              </div>

              {/* Avatar */}
              <div className="relative w-20 h-20 mx-auto mb-4">
                <div className="w-full h-full rounded-2xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center text-white text-2xl font-bold">
                  {doctor.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-card ${getStatusColor(doctor.status)}`} />
              </div>

              {/* Info */}
              <div className="text-center mb-4">
                <h3 className="font-semibold text-foreground mb-1">{doctor.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">{doctor.specialty}</p>
                <div className="flex items-center justify-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-medium text-foreground">{doctor.rating}</span>
                </div>
              </div>

              {/* Action Button */}
              {doctor.status === "online" ? (
                <Button
                  onClick={() => startCall(doctor)}
                  className="w-full bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-white font-medium rounded-xl h-10"
                >
                  <Video className="w-4 h-4 mr-2" />
                  Join Call
                </Button>
              ) : doctor.status === "busy" ? (
                <Button
                  disabled
                  variant="outline"
                  className="w-full bg-transparent rounded-xl h-10"
                >
                  <Clock className="w-4 h-4 mr-2" />
                  Wait ({doctor.waitTime}m)
                </Button>
              ) : (
                <Button
                  disabled
                  variant="outline"
                  className="w-full bg-transparent rounded-xl h-10"
                >
                  Unavailable
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Video Call Modal */}
      {isCallActive && activeDoctor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 animate-fade-in">
          <div className="relative w-full max-w-4xl mx-4 aspect-video rounded-2xl overflow-hidden border border-white/10 bg-slate-900 shadow-2xl animate-scale-in">
            {/* Remote Video (Placeholder) */}
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center text-white text-3xl font-bold mb-4">
                  {activeDoctor.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <p className="text-white font-medium">{activeDoctor.name}</p>
                <p className="text-white/60 text-sm">Connecting...</p>
              </div>
            </div>

            {/* Caller Name */}
            <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-black/50 backdrop-blur-sm">
              <span className="text-white text-sm font-medium">{activeDoctor.name}</span>
            </div>

            {/* Local Video (Small) */}
            <div className="absolute bottom-20 right-4 w-40 aspect-video rounded-xl overflow-hidden border border-white/20 bg-slate-800 shadow-lg">
              {isVideoOff ? (
                <div className="w-full h-full flex items-center justify-center">
                  <VideoOff className="w-8 h-8 text-white/40" />
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-700 to-slate-800">
                  <span className="text-white/60 text-xs">Your Camera</span>
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                  isMuted
                    ? "bg-rose-500 hover:bg-rose-600"
                    : "bg-white/10 hover:bg-white/20 backdrop-blur-sm"
                }`}
              >
                {isMuted ? (
                  <MicOff className="w-5 h-5 text-white" />
                ) : (
                  <Mic className="w-5 h-5 text-white" />
                )}
              </button>

              <button
                onClick={endCall}
                className="w-14 h-14 rounded-full bg-rose-500 hover:bg-rose-600 flex items-center justify-center transition-all duration-200 shadow-lg shadow-rose-500/30"
              >
                <Phone className="w-6 h-6 text-white rotate-[135deg]" />
              </button>

              <button
                onClick={() => setIsVideoOff(!isVideoOff)}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                  isVideoOff
                    ? "bg-rose-500 hover:bg-rose-600"
                    : "bg-white/10 hover:bg-white/20 backdrop-blur-sm"
                }`}
              >
                {isVideoOff ? (
                  <VideoOff className="w-5 h-5 text-white" />
                ) : (
                  <Video className="w-5 h-5 text-white" />
                )}
              </button>

              <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm flex items-center justify-center transition-all duration-200">
                <MessageSquare className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Close button */}
            <button
              onClick={endCall}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-sm transition-all duration-200"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
