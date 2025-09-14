"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Navbar } from "@/components/navbar"
import { Sprout, TrendingUp, Calendar, MapPin, ArrowLeft, Loader2, Star } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useToast } from "@/hooks/use-toast"

const soilTypes = ["Clay", "Sandy", "Loamy", "Silty", "Peaty", "Chalky"]
const seasons = ["Spring", "Summer", "Fall", "Winter"]

// Mock crop recommendation data
const mockRecommendations = [
  {
    crop: "Corn",
    confidence: 92,
    estimatedYield: "8.5 tons/hectare",
    profitability: "High",
    reasons: ["Optimal soil pH", "Suitable temperature range", "Good rainfall prediction"],
    plantingWindow: "March 15 - April 30",
    harvestTime: "September - October",
    marketPrice: "$245/ton",
  },
  {
    crop: "Soybeans",
    confidence: 88,
    estimatedYield: "3.2 tons/hectare",
    profitability: "High",
    reasons: ["Nitrogen-fixing benefits", "Market demand", "Weather conditions"],
    plantingWindow: "April 1 - May 15",
    harvestTime: "September - October",
    marketPrice: "$420/ton",
  },
  {
    crop: "Wheat",
    confidence: 75,
    estimatedYield: "4.8 tons/hectare",
    profitability: "Medium",
    reasons: ["Moderate soil suitability", "Average market conditions"],
    plantingWindow: "September - October",
    harvestTime: "June - July",
    marketPrice: "$180/ton",
  },
]

export default function CropPredictPage() {
  const [formData, setFormData] = useState({
    soilType: "",
    pH: "",
    rainfall: "",
    temperature: "",
    area: "",
    season: "",
    location: "",
  })
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [results, setResults] = useState<any[]>([])
  const { toast } = useToast()

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate required fields
    const requiredFields = ["soilType", "pH", "rainfall", "temperature", "area", "season"]
    const missingFields = requiredFields.filter((field) => !formData[field as keyof typeof formData])

    if (missingFields.length > 0) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields before analyzing.",
        variant: "destructive",
      })
      return
    }

    setIsAnalyzing(true)

    // Simulate API call
    setTimeout(() => {
      // Sort recommendations by confidence and add some randomization
      const shuffledRecommendations = [...mockRecommendations]
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .sort((a, b) => b.confidence - a.confidence)

      setResults(shuffledRecommendations)
      setIsAnalyzing(false)
      toast({
        title: "Analysis Complete",
        description: "Crop recommendations have been generated based on your inputs.",
      })
    }, 3000)
  }

  const resetForm = () => {
    setFormData({
      soilType: "",
      pH: "",
      rainfall: "",
      temperature: "",
      area: "",
      season: "",
      location: "",
    })
    setResults([])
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
          <h1 className="text-3xl font-bold mb-2">Crop Recommendation</h1>
          <p className="text-muted-foreground">Get AI-powered crop suggestions based on your field conditions</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sprout className="h-5 w-5" />
                Field Conditions
              </CardTitle>
              <CardDescription>
                Provide details about your field conditions for accurate crop recommendations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="soil-type">Soil Type *</Label>
                    <Select value={formData.soilType} onValueChange={(value) => handleInputChange("soilType", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select soil type" />
                      </SelectTrigger>
                      <SelectContent>
                        {soilTypes.map((soil) => (
                          <SelectItem key={soil} value={soil}>
                            {soil}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="ph">Soil pH *</Label>
                    <Input
                      id="ph"
                      type="number"
                      step="0.1"
                      min="0"
                      max="14"
                      placeholder="6.5"
                      value={formData.pH}
                      onChange={(e) => handleInputChange("pH", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="rainfall">Annual Rainfall (mm) *</Label>
                    <Input
                      id="rainfall"
                      type="number"
                      placeholder="800"
                      value={formData.rainfall}
                      onChange={(e) => handleInputChange("rainfall", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="temperature">Avg Temperature (°C) *</Label>
                    <Input
                      id="temperature"
                      type="number"
                      placeholder="25"
                      value={formData.temperature}
                      onChange={(e) => handleInputChange("temperature", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="area">Field Area (hectares) *</Label>
                    <Input
                      id="area"
                      type="number"
                      step="0.1"
                      placeholder="10.5"
                      value={formData.area}
                      onChange={(e) => handleInputChange("area", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="season">Planting Season *</Label>
                    <Select value={formData.season} onValueChange={(value) => handleInputChange("season", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select season" />
                      </SelectTrigger>
                      <SelectContent>
                        {seasons.map((season) => (
                          <SelectItem key={season} value={season}>
                            {season}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location (Optional)</Label>
                  <Input
                    id="location"
                    placeholder="City, State/Province"
                    value={formData.location}
                    onChange={(e) => handleInputChange("location", e.target.value)}
                  />
                </div>

                <div className="flex gap-4">
                  <Button type="submit" disabled={isAnalyzing} className="flex-1">
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      "Get Recommendations"
                    )}
                  </Button>
                  <Button type="button" variant="outline" onClick={resetForm}>
                    Reset
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Results Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Crop Recommendations
              </CardTitle>
              <CardDescription>
                {results.length > 0
                  ? "AI-generated crop suggestions for your field"
                  : "Results will appear here after analysis"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {results.length > 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="space-y-4"
                >
                  {results.map((recommendation, index) => (
                    <div key={recommendation.crop} className="border rounded-lg p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold flex items-center gap-2">
                          {index === 0 && <Star className="h-4 w-4 text-yellow-500" />}
                          {recommendation.crop}
                        </h3>
                        <div className="text-right">
                          <div className="text-sm font-medium text-primary">{recommendation.confidence}% match</div>
                          <div className="text-xs text-muted-foreground">Confidence</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Estimated Yield:</span>
                          <p className="text-muted-foreground">{recommendation.estimatedYield}</p>
                        </div>
                        <div>
                          <span className="font-medium">Profitability:</span>
                          <p
                            className={`${
                              recommendation.profitability === "High"
                                ? "text-green-600"
                                : recommendation.profitability === "Medium"
                                  ? "text-yellow-600"
                                  : "text-red-600"
                            }`}
                          >
                            {recommendation.profitability}
                          </p>
                        </div>
                        <div>
                          <span className="font-medium">Planting Window:</span>
                          <p className="text-muted-foreground">{recommendation.plantingWindow}</p>
                        </div>
                        <div>
                          <span className="font-medium">Market Price:</span>
                          <p className="text-muted-foreground">{recommendation.marketPrice}</p>
                        </div>
                      </div>

                      <div>
                        <span className="font-medium text-sm">Key Factors:</span>
                        <ul className="text-sm text-muted-foreground mt-1">
                          {recommendation.reasons.map((reason: string, idx: number) => (
                            <li key={idx} className="flex items-center gap-2">
                              <div className="w-1 h-1 bg-primary rounded-full" />
                              {reason}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}

                  <div className="flex gap-4 mt-6">
                    <Button className="flex-1">Save Recommendations</Button>
                    <Button variant="outline" className="flex-1 bg-transparent">
                      Get Detailed Report
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <Sprout className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Fill in the field conditions to get crop recommendations</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Information Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Optimal Timing
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Our AI considers seasonal patterns, weather forecasts, and market trends to suggest the best planting
                windows.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Yield Optimization
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Recommendations are based on soil analysis, climate data, and historical yield performance in your
                region.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Local Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Location-specific recommendations consider local market conditions, transportation costs, and buyer
                preferences.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
