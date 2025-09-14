"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Navbar } from "@/components/navbar"
import { Upload, Camera, AlertTriangle, CheckCircle, ArrowLeft, Loader2 } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useToast } from "@/hooks/use-toast"

const cropTypes = ["Tomato", "Corn", "Wheat", "Soybean", "Rice", "Potato", "Cotton", "Sugarcane", "Barley", "Oats"]

// Mock disease database for demonstration
const mockDiseases = {
  tomato: [
    {
      name: "Early Blight",
      confidence: 92,
      severity: "moderate",
      treatment: "Apply fungicide containing chlorothalonil or copper-based compounds",
      prevention: "Ensure proper spacing, avoid overhead watering, rotate crops",
    },
    {
      name: "Late Blight",
      confidence: 88,
      severity: "severe",
      treatment: "Apply systemic fungicide immediately, remove affected plants",
      prevention: "Use resistant varieties, improve air circulation, avoid wet conditions",
    },
  ],
  corn: [
    {
      name: "Northern Corn Leaf Blight",
      confidence: 85,
      severity: "moderate",
      treatment: "Apply triazole fungicides at early stages",
      prevention: "Plant resistant hybrids, practice crop rotation",
    },
  ],
  wheat: [
    {
      name: "Wheat Rust",
      confidence: 90,
      severity: "severe",
      treatment: "Apply fungicide containing propiconazole",
      prevention: "Use resistant varieties, monitor weather conditions",
    },
  ],
}

export default function DiseasePredictPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [cropType, setCropType] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<any>(null)
  const { toast } = useToast()

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      const url = URL.createObjectURL(file)
      setPreviewUrl(url)
      setResult(null)
    }
  }

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault()
  }

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault()
    const file = event.dataTransfer.files[0]
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file)
      const url = URL.createObjectURL(file)
      setPreviewUrl(url)
      setResult(null)
    }
  }

  const handleAnalyze = async () => {
    if (!selectedFile || !cropType) {
      toast({
        title: "Missing Information",
        description: "Please select an image and crop type before analyzing.",
        variant: "destructive",
      })
      return
    }

    setIsAnalyzing(true)

    // Simulate API call with mock data
    setTimeout(() => {
      const cropKey = cropType.toLowerCase() as keyof typeof mockDiseases
      const diseases = mockDiseases[cropKey] || []
      const randomDisease = diseases[Math.floor(Math.random() * diseases.length)]

      if (randomDisease) {
        setResult({
          disease: randomDisease.name,
          confidence: randomDisease.confidence,
          severity: randomDisease.severity,
          treatment: randomDisease.treatment,
          prevention: randomDisease.prevention,
          isHealthy: false,
        })
      } else {
        // Healthy crop result
        setResult({
          disease: "No Disease Detected",
          confidence: 96,
          severity: "none",
          treatment: "No treatment needed",
          prevention: "Continue current care practices",
          isHealthy: true,
        })
      }

      setIsAnalyzing(false)
      toast({
        title: "Analysis Complete",
        description: "Disease detection analysis has been completed.",
      })
    }, 3000)
  }

  const resetAnalysis = () => {
    setSelectedFile(null)
    setPreviewUrl(null)
    setCropType("")
    setResult(null)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/predict"
            className="inline-flex items-center gap-2 text-primary hover:opacity-80 transition-opacity mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Predictions
          </Link>
          <h1 className="text-3xl font-bold mb-2">Disease Detection</h1>
          <p className="text-muted-foreground">
            Upload crop images to identify diseases and get treatment recommendations
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5" />
                Upload Crop Image
              </CardTitle>
              <CardDescription>
                Take a clear photo of the affected crop area for accurate disease detection
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* File Upload Area */}
              <div
                className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => document.getElementById("file-upload")?.click()}
              >
                {previewUrl ? (
                  <div className="space-y-4">
                    <img src={previewUrl || "/placeholder.svg"} alt="Preview" className="max-h-48 mx-auto rounded-lg" />
                    <p className="text-sm text-muted-foreground">Click to change image</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Upload className="h-12 w-12 text-muted-foreground mx-auto" />
                    <div>
                      <p className="text-lg font-medium">Drop your image here</p>
                      <p className="text-sm text-muted-foreground">or click to browse files</p>
                    </div>
                  </div>
                )}
                <Input id="file-upload" type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />
              </div>

              {/* Crop Type Selection */}
              <div className="space-y-2">
                <Label htmlFor="crop-type">Crop Type</Label>
                <Select value={cropType} onValueChange={setCropType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select crop type" />
                  </SelectTrigger>
                  <SelectContent>
                    {cropTypes.map((crop) => (
                      <SelectItem key={crop} value={crop}>
                        {crop}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <Button onClick={handleAnalyze} disabled={!selectedFile || !cropType || isAnalyzing} className="flex-1">
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    "Analyze Image"
                  )}
                </Button>
                <Button variant="outline" onClick={resetAnalysis}>
                  Reset
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Results Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {result?.isHealthy ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-yellow-500" />
                )}
                Analysis Results
              </CardTitle>
              <CardDescription>
                {result ? "AI-powered disease detection results" : "Results will appear here after analysis"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {result ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="space-y-6"
                >
                  {/* Disease Detection Result */}
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-lg">{result.disease}</h3>
                      <span className="text-sm font-medium text-primary">{result.confidence}% confidence</span>
                    </div>
                    {!result.isHealthy && (
                      <div className="flex items-center gap-2">
                        <span className="text-sm">Severity:</span>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            result.severity === "severe"
                              ? "bg-red-100 text-red-800"
                              : result.severity === "moderate"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-green-100 text-green-800"
                          }`}
                        >
                          {result.severity}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Treatment Recommendations */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4" />
                        Treatment
                      </h4>
                      <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">{result.treatment}</p>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <CheckCircle className="h-4 w-4" />
                        Prevention
                      </h4>
                      <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">{result.prevention}</p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <Button className="flex-1">Save to History</Button>
                    <Button variant="outline" className="flex-1 bg-transparent">
                      Get Expert Consultation
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <Camera className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Upload an image and select crop type to begin analysis</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Tips Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Tips for Better Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Clear Images</p>
                  <p className="text-muted-foreground">Take photos in good lighting with sharp focus</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Close-up Shots</p>
                  <p className="text-muted-foreground">Focus on affected areas for better detection</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Multiple Angles</p>
                  <p className="text-muted-foreground">Take photos from different perspectives</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
