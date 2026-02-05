"use client"

import React from "react"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  ScanLine, 
  Upload, 
  Camera, 
  FileImage, 
  CheckCircle2, 
  Pill, 
  Clock, 
  AlertCircle,
  Sparkles,
  Loader2,
  X,
  Calendar,
  RefreshCw
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface ScannedMedicine {
  name: string
  dosage: string
  frequency: string
  duration: string
  instructions: string
}

export function PrescriptionScannerSection() {
  const [isScanning, setIsScanning] = useState(false)
  const [scanComplete, setScanComplete] = useState(false)
  const [scanProgress, setScanProgress] = useState(0)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [scannedMedicines, setScannedMedicines] = useState<ScannedMedicine[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const mockMedicines: ScannedMedicine[] = [
    {
      name: "Amoxicillin",
      dosage: "500mg",
      frequency: "3 times daily",
      duration: "7 days",
      instructions: "Take with food. Complete full course."
    },
    {
      name: "Omeprazole",
      dosage: "20mg",
      frequency: "Once daily",
      duration: "14 days",
      instructions: "Take 30 minutes before breakfast."
    },
    {
      name: "Vitamin D3",
      dosage: "1000 IU",
      frequency: "Once daily",
      duration: "30 days",
      instructions: "Take with fatty meal for better absorption."
    }
  ]

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string)
        startScanning()
      }
      reader.readAsDataURL(file)
    }
  }

  const startScanning = () => {
    setIsScanning(true)
    setScanComplete(false)
    setScanProgress(0)
    setScannedMedicines([])

    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsScanning(false)
          setScanComplete(true)
          setScannedMedicines(mockMedicines)
          return 100
        }
        return prev + 2
      })
    }, 50)
  }

  const handleDemoScan = () => {
    setUploadedImage("/placeholder-prescription.jpg")
    startScanning()
  }

  const resetScanner = () => {
    setUploadedImage(null)
    setScanComplete(false)
    setScanProgress(0)
    setScannedMedicines([])
    setIsScanning(false)
  }

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-cyan-950/5 to-background dark:via-cyan-950/20" />
      
      {/* Animated grid */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      {/* Floating orbs */}
      <motion.div 
        className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div 
        className="absolute bottom-20 right-10 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"
        animate={{ 
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="relative container mx-auto px-4">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6">
            <ScanLine className="w-4 h-4 text-cyan-500" />
            <span className="text-sm font-medium text-cyan-600 dark:text-cyan-400">AI-Powered Technology</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            <span className="bg-gradient-to-r from-cyan-600 via-teal-500 to-cyan-600 bg-clip-text text-transparent">
              Prescription Scanner
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Upload a photo of your prescription and our advanced OCR technology will automatically 
            extract medication details and set up your reminders.
          </p>
        </motion.div>

        {/* Scanner Interface */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Upload Area */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="relative overflow-hidden border-white/10 bg-card/50 backdrop-blur-xl h-full">
              {/* Glow effect */}
              <div className="absolute -inset-px bg-gradient-to-r from-cyan-500/20 via-transparent to-teal-500/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative p-8">
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-cyan-500/10">
                    <Camera className="w-5 h-5 text-cyan-500" />
                  </div>
                  Upload Prescription
                </h3>

                {/* Upload Zone */}
                <div 
                  className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer
                    ${uploadedImage 
                      ? 'border-cyan-500/50 bg-cyan-500/5' 
                      : 'border-border hover:border-cyan-500/50 hover:bg-cyan-500/5'
                    }`}
                  onClick={() => !uploadedImage && fileInputRef.current?.click()}
                >
                  <input 
                    ref={fileInputRef}
                    type="file" 
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileUpload}
                  />

                  <AnimatePresence mode="wait">
                    {uploadedImage ? (
                      <motion.div
                        key="preview"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="relative"
                      >
                        {/* Image preview placeholder */}
                        <div className="relative w-full h-48 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 rounded-xl overflow-hidden">
                          {/* Scan line animation */}
                          {isScanning && (
                            <motion.div 
                              className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
                              animate={{ top: ["0%", "100%", "0%"] }}
                              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            />
                          )}
                          
                          {/* Prescription preview content */}
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center p-4">
                              <FileImage className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                              <p className="text-sm text-muted-foreground">Prescription Image</p>
                            </div>
                          </div>

                          {/* Corner markers */}
                          <div className="absolute top-2 left-2 w-6 h-6 border-l-2 border-t-2 border-cyan-500" />
                          <div className="absolute top-2 right-2 w-6 h-6 border-r-2 border-t-2 border-cyan-500" />
                          <div className="absolute bottom-2 left-2 w-6 h-6 border-l-2 border-b-2 border-cyan-500" />
                          <div className="absolute bottom-2 right-2 w-6 h-6 border-r-2 border-b-2 border-cyan-500" />
                        </div>

                        {/* Progress bar */}
                        {isScanning && (
                          <div className="mt-4">
                            <div className="flex items-center justify-between text-sm mb-2">
                              <span className="text-muted-foreground">Analyzing prescription...</span>
                              <span className="text-cyan-500 font-medium">{scanProgress}%</span>
                            </div>
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                              <motion.div 
                                className="h-full bg-gradient-to-r from-cyan-500 to-teal-500"
                                style={{ width: `${scanProgress}%` }}
                              />
                            </div>
                          </div>
                        )}

                        {scanComplete && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-4 flex items-center justify-center gap-2 text-emerald-500"
                          >
                            <CheckCircle2 className="w-5 h-5" />
                            <span className="font-medium">Scan Complete!</span>
                          </motion.div>
                        )}

                        {/* Reset button */}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-background border shadow-lg"
                          onClick={(e) => {
                            e.stopPropagation()
                            resetScanner()
                          }}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="upload"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-teal-500/20 flex items-center justify-center">
                          <Upload className="w-8 h-8 text-cyan-500" />
                        </div>
                        <p className="font-medium mb-1">Drop your prescription here</p>
                        <p className="text-sm text-muted-foreground mb-4">or click to browse</p>
                        <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
                          <span>PNG, JPG up to 10MB</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Demo button */}
                {!uploadedImage && (
                  <Button 
                    className="w-full mt-4 bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white shadow-lg shadow-cyan-500/20"
                    onClick={handleDemoScan}
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Try Demo Scan
                  </Button>
                )}

                {scanComplete && (
                  <Button 
                    variant="outline"
                    className="w-full mt-4 bg-transparent"
                    onClick={resetScanner}
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Scan Another Prescription
                  </Button>
                )}
              </div>
            </Card>
          </motion.div>

          {/* Results Area */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="relative overflow-hidden border-white/10 bg-card/50 backdrop-blur-xl h-full">
              <div className="relative p-8">
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-teal-500/10">
                    <Pill className="w-5 h-5 text-teal-500" />
                  </div>
                  Extracted Medications
                </h3>

                <AnimatePresence mode="wait">
                  {scannedMedicines.length > 0 ? (
                    <motion.div
                      key="results"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-4"
                    >
                      {scannedMedicines.map((medicine, index) => (
                        <motion.div
                          key={medicine.name}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="p-4 rounded-xl bg-gradient-to-r from-white/5 to-white/10 dark:from-white/5 dark:to-white/10 border border-white/10"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h4 className="font-semibold text-foreground">{medicine.name}</h4>
                              <p className="text-sm text-cyan-500 font-medium">{medicine.dosage}</p>
                            </div>
                            <div className="px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-medium">
                              Verified
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3 text-sm">
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Clock className="w-4 h-4" />
                              <span>{medicine.frequency}</span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Calendar className="w-4 h-4" />
                              <span>{medicine.duration}</span>
                            </div>
                          </div>
                          
                          <div className="mt-3 pt-3 border-t border-white/10">
                            <div className="flex items-start gap-2 text-sm text-muted-foreground">
                              <AlertCircle className="w-4 h-4 mt-0.5 text-amber-500" />
                              <span>{medicine.instructions}</span>
                            </div>
                          </div>
                        </motion.div>
                      ))}

                      <Button className="w-full mt-4 bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white">
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Add All to My Medications
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="h-64 flex flex-col items-center justify-center text-center"
                    >
                      {isScanning ? (
                        <>
                          <Loader2 className="w-12 h-12 text-cyan-500 animate-spin mb-4" />
                          <p className="text-muted-foreground">Analyzing your prescription...</p>
                          <p className="text-sm text-muted-foreground mt-1">Using advanced OCR technology</p>
                        </>
                      ) : (
                        <>
                          <div className="w-16 h-16 rounded-2xl bg-muted/50 flex items-center justify-center mb-4">
                            <ScanLine className="w-8 h-8 text-muted-foreground" />
                          </div>
                          <p className="text-muted-foreground">No prescription scanned yet</p>
                          <p className="text-sm text-muted-foreground mt-1">Upload or take a photo to get started</p>
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Features list */}
        <motion.div 
          className="grid md:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {[
            { icon: ScanLine, title: "Smart OCR", desc: "Reads handwritten prescriptions accurately" },
            { icon: Sparkles, title: "AI Analysis", desc: "Identifies medications and dosages automatically" },
            { icon: Clock, title: "Auto Reminders", desc: "Sets up medication schedules instantly" }
          ].map((feature) => (
            <div key={feature.title} className="flex items-center gap-4 p-4 rounded-xl bg-card/30 backdrop-blur border border-white/5">
              <div className="p-2 rounded-lg bg-cyan-500/10">
                <feature.icon className="w-5 h-5 text-cyan-500" />
              </div>
              <div>
                <h4 className="font-medium text-sm">{feature.title}</h4>
                <p className="text-xs text-muted-foreground">{feature.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
