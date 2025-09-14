"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { Brain, Camera, Sprout, TrendingUp, ArrowRight, Leaf, Sun, Droplets } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

const predictionFeatures = [
  {
    title: "Disease Detection",
    description: "Upload crop images to identify diseases and get treatment recommendations",
    icon: Camera,
    href: "/disease-predict",
    color: "bg-red-500",
    stats: "94% accuracy",
  },
  {
    title: "Crop Recommendation",
    description: "Get AI-powered suggestions for optimal crop selection based on conditions",
    icon: Sprout,
    href: "/crop-predict",
    color: "bg-green-500",
    stats: "30% yield increase",
  },
]

const benefits = [
  {
    title: "Increased Yield",
    description: "Optimize crop selection for maximum productivity",
    icon: TrendingUp,
    value: "30%",
  },
  {
    title: "Disease Prevention",
    description: "Early detection prevents crop loss",
    icon: Leaf,
    value: "85%",
  },
  {
    title: "Cost Savings",
    description: "Reduce unnecessary treatments and inputs",
    icon: Sun,
    value: "$2,400",
  },
  {
    title: "Water Efficiency",
    description: "Optimize irrigation based on crop needs",
    icon: Droplets,
    value: "25%",
  },
]

const recentPredictions = [
  {
    id: 1,
    type: "disease",
    crop: "Tomato",
    result: "Early Blight Detected",
    confidence: 92,
    date: "2 hours ago",
    status: "warning",
  },
  {
    id: 2,
    type: "crop",
    location: "Field A-12",
    result: "Corn Recommended",
    confidence: 88,
    date: "1 day ago",
    status: "success",
  },
  {
    id: 3,
    type: "disease",
    crop: "Wheat",
    result: "Healthy Crop",
    confidence: 96,
    date: "2 days ago",
    status: "success",
  },
]

export default function PredictPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex justify-center mb-4">
              <Brain className="h-16 w-16 text-primary" />
            </div>
            <h1 className="text-4xl font-bold mb-4">AI-Powered Crop Intelligence</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Harness the power of artificial intelligence to make smarter farming decisions and maximize your crop
              yields.
            </p>
          </motion.div>
        </div>

        {/* Main Prediction Features */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {predictionFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
                <CardHeader className="text-center pb-4">
                  <div
                    className={`w-16 h-16 rounded-full ${feature.color} flex items-center justify-center mx-auto mb-4`}
                  >
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl">{feature.title}</CardTitle>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                  <div className="text-sm font-semibold text-primary">{feature.stats}</div>
                </CardHeader>
                <CardContent className="text-center">
                  <Link href={feature.href}>
                    <Button
                      size="lg"
                      className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                    >
                      Get Started
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Why Use AI Predictions?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="text-center">
                  <CardContent className="pt-6">
                    <benefit.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                    <div className="text-2xl font-bold text-primary mb-2">{benefit.value}</div>
                    <h3 className="font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recent Predictions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Predictions</CardTitle>
            <CardDescription>Your latest AI analysis results</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPredictions.map((prediction) => (
                <div key={prediction.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-3 h-3 rounded-full ${
                        prediction.status === "success" ? "bg-green-500" : "bg-yellow-500"
                      }`}
                    />
                    <div>
                      <div className="font-semibold">
                        {prediction.type === "disease" ? prediction.crop : prediction.location}
                      </div>
                      <div className="text-sm text-muted-foreground">{prediction.result}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold">{prediction.confidence}% confidence</div>
                    <div className="text-xs text-muted-foreground">{prediction.date}</div>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-4">
              View All Predictions
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
