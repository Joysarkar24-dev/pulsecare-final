"use client"

import { useState } from "react"
import { AlertTriangle, X, Edit2, Save, Droplet, Heart, Phone, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { UserData } from "./auth-modal"

interface SOSButtonProps {
  user: UserData | null
}

interface EmergencyInfo {
  name: string
  bloodType: string
  allergies: string
  conditions: string
  emergencyContact: string
}

export function SOSButton({ user }: SOSButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [emergencyInfo, setEmergencyInfo] = useState<EmergencyInfo>({
    name: user?.name || "Not set",
    bloodType: "O+",
    allergies: user?.allergies.join(", ") || "None reported",
    conditions: user?.diseases || "None reported",
    emergencyContact: user?.phone || "Not set",
  })

  const handleSave = () => {
    setIsEditing(false)
    // In a real app, save to localStorage or backend
  }

  return (
    <>
      {/* SOS Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 group"
        aria-label="Emergency SOS"
      >
        <div className="relative">
          {/* Pulse rings */}
          <div className="absolute inset-0 rounded-full bg-rose-500 animate-ping opacity-25" />
          <div className="absolute inset-0 rounded-full bg-rose-500/50 animate-pulse" />
          
          {/* Button */}
          <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-rose-500 to-rose-600 flex items-center justify-center shadow-xl shadow-rose-500/30 transition-transform duration-300 group-hover:scale-110">
            <span className="text-white font-bold text-lg">SOS</span>
          </div>
        </div>
      </button>

      {/* Emergency Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          {/* Modal */}
          <div className="relative w-full max-w-md rounded-2xl overflow-hidden bg-gradient-to-br from-rose-600 to-rose-700 shadow-2xl animate-scale-in">
            {/* Header */}
            <div className="relative p-6 text-center border-b border-white/10">
              <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:20px_20px]" />
              <div className="relative">
                <div className="w-16 h-16 mx-auto rounded-full bg-white/10 flex items-center justify-center mb-4 animate-pulse">
                  <AlertTriangle className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-1">EMERGENCY MEDICAL ID</h2>
                <p className="text-rose-100/80 text-sm">Critical information for first responders</p>
              </div>
              
              {/* Close button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              {/* Name */}
              <InfoRow
                icon={User}
                label="Name"
                value={emergencyInfo.name}
                isEditing={isEditing}
                onChange={(v) => setEmergencyInfo({ ...emergencyInfo, name: v })}
              />

              {/* Blood Type */}
              <InfoRow
                icon={Droplet}
                label="Blood Type"
                value={emergencyInfo.bloodType}
                isEditing={isEditing}
                onChange={(v) => setEmergencyInfo({ ...emergencyInfo, bloodType: v })}
                highlight
              />

              {/* Allergies */}
              <InfoRow
                icon={AlertTriangle}
                label="Critical Allergies"
                value={emergencyInfo.allergies}
                isEditing={isEditing}
                onChange={(v) => setEmergencyInfo({ ...emergencyInfo, allergies: v })}
                alert
              />

              {/* Conditions */}
              <InfoRow
                icon={Heart}
                label="Medical Conditions"
                value={emergencyInfo.conditions}
                isEditing={isEditing}
                onChange={(v) => setEmergencyInfo({ ...emergencyInfo, conditions: v })}
              />

              {/* Emergency Contact */}
              <InfoRow
                icon={Phone}
                label="Emergency Contact"
                value={emergencyInfo.emergencyContact}
                isEditing={isEditing}
                onChange={(v) => setEmergencyInfo({ ...emergencyInfo, emergencyContact: v })}
              />
            </div>

            {/* Actions */}
            <div className="p-6 pt-0">
              {isEditing ? (
                <Button
                  onClick={handleSave}
                  className="w-full h-12 bg-white text-rose-600 hover:bg-rose-50 font-semibold rounded-xl"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Emergency Info
                </Button>
              ) : (
                <Button
                  onClick={() => setIsEditing(true)}
                  variant="outline"
                  className="w-full h-12 bg-transparent border-white/30 text-white hover:bg-white/10 font-medium rounded-xl"
                >
                  <Edit2 className="w-4 h-4 mr-2" />
                  Edit Information
                </Button>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 pb-6">
              <p className="text-center text-xs text-rose-100/60">
                This information is stored locally and can be accessed without unlocking your device in emergencies.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function InfoRow({
  icon: Icon,
  label,
  value,
  isEditing,
  onChange,
  highlight,
  alert,
}: {
  icon: typeof User
  label: string
  value: string
  isEditing: boolean
  onChange: (value: string) => void
  highlight?: boolean
  alert?: boolean
}) {
  return (
    <div
      className={`p-4 rounded-xl ${
        alert
          ? "bg-amber-500/20 border border-amber-400/30"
          : highlight
          ? "bg-cyan-500/20 border border-cyan-400/30"
          : "bg-white/10"
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center ${
            alert
              ? "bg-amber-400/20"
              : highlight
              ? "bg-cyan-400/20"
              : "bg-white/10"
          }`}
        >
          <Icon
            className={`w-5 h-5 ${
              alert
                ? "text-amber-300"
                : highlight
                ? "text-cyan-300"
                : "text-white/80"
            }`}
          />
        </div>
        <div className="flex-1">
          <p className="text-xs text-rose-100/60 mb-0.5">{label}</p>
          {isEditing ? (
            <Input
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="h-8 bg-white/10 border-white/20 text-white text-sm placeholder:text-white/40"
            />
          ) : (
            <p
              className={`font-semibold ${
                alert ? "text-amber-200" : highlight ? "text-cyan-200" : "text-white"
              }`}
            >
              {value}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
