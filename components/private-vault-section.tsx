"use client"

import { useState } from "react"
import {
  Lock,
  Shield,
  FileText,
  ImageIcon,
  Upload,
  Download,
  Trash2,
  Eye,
  EyeOff,
  FolderOpen,
  Plus,
  X,
  CheckCircle,
  AlertTriangle,
  Key,
  Fingerprint,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface VaultFile {
  id: number
  name: string
  type: "prescription" | "report" | "image" | "document"
  size: string
  date: string
  encrypted: boolean
}

export function PrivateVaultSection() {
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [pin, setPin] = useState("")
  const [pinError, setPinError] = useState(false)
  const [showPin, setShowPin] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<number[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)

  const [files] = useState<VaultFile[]>([
    {
      id: 1,
      name: "Blood_Test_Report_Jan2026.pdf",
      type: "report",
      size: "2.4 MB",
      date: "Jan 15, 2026",
      encrypted: true,
    },
    {
      id: 2,
      name: "Prescription_DrSmith.jpg",
      type: "prescription",
      size: "1.1 MB",
      date: "Jan 10, 2026",
      encrypted: true,
    },
    {
      id: 3,
      name: "MRI_Scan_Brain.dicom",
      type: "image",
      size: "45.2 MB",
      date: "Dec 28, 2025",
      encrypted: true,
    },
    {
      id: 4,
      name: "Insurance_Card.pdf",
      type: "document",
      size: "0.8 MB",
      date: "Dec 15, 2025",
      encrypted: true,
    },
    {
      id: 5,
      name: "Vaccination_Record.pdf",
      type: "document",
      size: "1.5 MB",
      date: "Nov 20, 2025",
      encrypted: true,
    },
  ])

  const handleUnlock = () => {
    if (pin === "1234" || pin.length >= 4) {
      setIsUnlocked(true)
      setPinError(false)
    } else {
      setPinError(true)
    }
  }

  const handleUpload = () => {
    setIsUploading(true)
    setUploadProgress(0)
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => setIsUploading(false), 500)
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const toggleFileSelection = (id: number) => {
    setSelectedFiles((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    )
  }

  const getFileIcon = (type: VaultFile["type"]) => {
    switch (type) {
      case "prescription":
        return FileText
      case "report":
        return FileText
      case "image":
        return ImageIcon
      case "document":
        return FileText
    }
  }

  const getFileColor = (type: VaultFile["type"]) => {
    switch (type) {
      case "prescription":
        return "text-cyan-500 bg-cyan-500/10"
      case "report":
        return "text-emerald-500 bg-emerald-500/10"
      case "image":
        return "text-violet-500 bg-violet-500/10"
      case "document":
        return "text-amber-500 bg-amber-500/10"
    }
  }

  return (
    <section id="vault" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-slate-500/5 to-background" />

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/3 -right-32 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{
            background: "radial-gradient(circle, rgb(100, 116, 139) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-500/10 border border-slate-500/20 text-slate-600 dark:text-slate-400 text-sm font-medium mb-6">
            <Lock className="w-4 h-4" />
            <span>Bank-Level Security</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Private Medical Vault
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Your medical records, prescriptions, and health documents encrypted and secured with 
            AES-256 encryption. Only you have access.
          </p>
        </div>

        {/* Vault Container */}
        <div className="max-w-4xl mx-auto">
          {!isUnlocked ? (
            /* Lock Screen */
            <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm overflow-hidden">
              <div className="p-8 sm:p-12 text-center">
                {/* Lock Icon */}
                <div className="relative w-24 h-24 mx-auto mb-8">
                  <div className="absolute inset-0 rounded-full bg-slate-500/10 animate-pulse" />
                  <div className="relative w-full h-full rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center">
                    <Lock className="w-10 h-10 text-white" />
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-foreground mb-2">Vault Locked</h3>
                <p className="text-muted-foreground mb-8">
                  Enter your PIN to access your private medical documents
                </p>

                {/* PIN Input */}
                <div className="max-w-xs mx-auto space-y-4">
                  <div className="relative">
                    <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      type={showPin ? "text" : "password"}
                      value={pin}
                      onChange={(e) => {
                        setPin(e.target.value)
                        setPinError(false)
                      }}
                      onKeyDown={(e) => e.key === "Enter" && handleUnlock()}
                      placeholder="Enter PIN"
                      maxLength={6}
                      className={`pl-12 pr-12 h-14 text-center text-2xl tracking-widest rounded-xl ${
                        pinError ? "border-rose-500 focus:border-rose-500" : ""
                      }`}
                    />
                    <button
                      onClick={() => setShowPin(!showPin)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>

                  {pinError && (
                    <p className="text-sm text-rose-500 flex items-center justify-center gap-1">
                      <AlertTriangle className="w-4 h-4" />
                      Invalid PIN. Please try again.
                    </p>
                  )}

                  <Button
                    onClick={handleUnlock}
                    className="w-full h-12 rounded-xl bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-500 hover:to-slate-600 text-white font-medium"
                  >
                    <Lock className="w-4 h-4 mr-2" />
                    Unlock Vault
                  </Button>

                  <button className="flex items-center justify-center gap-2 w-full text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <Fingerprint className="w-4 h-4" />
                    Use Biometric Instead
                  </button>
                </div>

                {/* Security Info */}
                <div className="mt-8 pt-8 border-t border-border/50">
                  <div className="flex flex-wrap justify-center gap-6">
                    {[
                      { icon: Shield, text: "AES-256 Encryption" },
                      { icon: Lock, text: "Zero-Knowledge" },
                      { icon: Fingerprint, text: "Biometric Ready" },
                    ].map((item) => (
                      <div
                        key={item.text}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <item.icon className="w-4 h-4 text-emerald-500" />
                        <span>{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Unlocked Vault */
            <div className="space-y-6 animate-fade-in">
              {/* Vault Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Vault Unlocked</p>
                    <p className="text-sm text-muted-foreground">
                      {files.length} files • All encrypted
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    onClick={handleUpload}
                    disabled={isUploading}
                    className="rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-white"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Upload
                  </Button>
                  <Button
                    onClick={() => setIsUnlocked(false)}
                    variant="outline"
                    className="rounded-xl bg-transparent"
                  >
                    <Lock className="w-4 h-4 mr-2" />
                    Lock
                  </Button>
                </div>
              </div>

              {/* Upload Progress */}
              {isUploading && (
                <div className="p-4 rounded-xl border border-border/50 bg-card/80 animate-fade-in">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                      <Upload className="w-4 h-4 text-cyan-500" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">Uploading & Encrypting...</p>
                      <p className="text-xs text-muted-foreground">document.pdf</p>
                    </div>
                    <span className="text-sm font-medium text-cyan-500">{uploadProgress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-teal-500 transition-all duration-200"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* File Actions */}
              {selectedFiles.length > 0 && (
                <div className="flex items-center justify-between p-4 rounded-xl bg-primary/5 border border-primary/20 animate-fade-in">
                  <span className="text-sm text-foreground">
                    {selectedFiles.length} file(s) selected
                  </span>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="rounded-lg bg-transparent">
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </Button>
                    <Button variant="outline" size="sm" className="rounded-lg bg-transparent text-rose-500 hover:text-rose-600 hover:bg-rose-500/10">
                      <Trash2 className="w-4 h-4 mr-1" />
                      Delete
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedFiles([])}
                      className="rounded-lg"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Files Grid */}
              <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm overflow-hidden">
                <div className="p-4 border-b border-border/50">
                  <div className="flex items-center gap-2">
                    <FolderOpen className="w-5 h-5 text-muted-foreground" />
                    <span className="font-medium text-foreground">Medical Documents</span>
                  </div>
                </div>

                <div className="divide-y divide-border/50">
                  {files.map((file, index) => {
                    const FileIcon = getFileIcon(file.type)
                    const colorClass = getFileColor(file.type)
                    const isSelected = selectedFiles.includes(file.id)

                    return (
                      <div
                        key={file.id}
                        onClick={() => toggleFileSelection(file.id)}
                        className={`flex items-center gap-4 p-4 cursor-pointer transition-all duration-200 hover:bg-muted/30 ${
                          isSelected ? "bg-primary/5" : ""
                        }`}
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        {/* Checkbox */}
                        <div
                          className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200 ${
                            isSelected
                              ? "bg-primary border-primary"
                              : "border-muted-foreground/30"
                          }`}
                        >
                          {isSelected && <CheckCircle className="w-3 h-3 text-primary-foreground" />}
                        </div>

                        {/* File Icon */}
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorClass}`}>
                          <FileIcon className="w-5 h-5" />
                        </div>

                        {/* File Info */}
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground truncate">{file.name}</p>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span>{file.size}</span>
                            <span>{file.date}</span>
                            {file.encrypted && (
                              <span className="flex items-center gap-1 text-emerald-500">
                                <Lock className="w-3 h-3" />
                                Encrypted
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2">
                          <button className="p-2 rounded-lg hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-2 rounded-lg hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors">
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Empty State Drop Zone */}
                <div className="p-8 border-t border-dashed border-border/50 text-center">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-muted/50 flex items-center justify-center mb-3">
                    <Plus className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Drop files here or click Upload to add documents
                  </p>
                </div>
              </div>

              {/* Storage Info */}
              <div className="p-4 rounded-xl border border-border/50 bg-card/80">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-muted-foreground">Storage Used</span>
                  <span className="text-sm font-medium text-foreground">51 MB / 5 GB</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-teal-500"
                    style={{ width: "1%" }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
