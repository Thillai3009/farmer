"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Navbar } from "@/components/navbar"
import {
  TrendingUp,
  TrendingDown,
  Sprout,
  DollarSign,
  Users,
  AlertTriangle,
  Thermometer,
  Droplets,
  Sun,
  Wind,
  ArrowRight,
  Plus,
} from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const stats = [
  {
    title: "Total Revenue",
    value: "$12,450",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
  },
  {
    title: "Active Crops",
    value: "8",
    change: "+2",
    trend: "up",
    icon: Sprout,
  },
  {
    title: "Market Orders",
    value: "24",
    change: "-3",
    trend: "down",
    icon: Users,
  },
  {
    title: "Yield Efficiency",
    value: "94%",
    change: "+5.2%",
    trend: "up",
    icon: TrendingUp,
  },
]

const revenueData = [
  { month: "Jan", revenue: 8400 },
  { month: "Feb", revenue: 9200 },
  { month: "Mar", revenue: 10100 },
  { month: "Apr", revenue: 11200 },
  { month: "May", revenue: 12450 },
  { month: "Jun", revenue: 13800 },
]

const cropData = [
  { crop: "Tomatoes", yield: 85, target: 90 },
  { crop: "Corn", yield: 92, target: 88 },
  { crop: "Wheat", yield: 78, target: 85 },
  { crop: "Soybeans", yield: 88, target: 90 },
]

const weatherData = {
  temperature: 24,
  humidity: 68,
  rainfall: 12,
  windSpeed: 8,
  uvIndex: 6,
}

const recentActivities = [
  {
    id: 1,
    type: "harvest",
    message: "Tomato harvest completed - 2.5 tons",
    time: "2 hours ago",
    status: "success",
  },
  {
    id: 2,
    type: "alert",
    message: "Disease detected in corn field B-12",
    time: "4 hours ago",
    status: "warning",
  },
  {
    id: 3,
    type: "market",
    message: "New buyer interested in wheat crop",
    time: "6 hours ago",
    status: "info",
  },
  {
    id: 4,
    type: "prediction",
    message: "Optimal planting window for soybeans: Next week",
    time: "1 day ago",
    status: "info",
  },
]

const quickActions = [
  {
    title: "Report Crop Issue",
    description: "Report disease or pest problems",
    href: "/disease-predict",
    icon: AlertTriangle,
    color: "bg-red-500",
  },
  {
    title: "Predict Best Crop",
    description: "Get AI recommendations",
    href: "/predict",
    icon: Sprout,
    color: "bg-green-500",
  },
  {
    title: "List New Product",
    description: "Add items to marketplace",
    href: "/marketplace/new",
    icon: Plus,
    color: "bg-blue-500",
  },
  {
    title: "View Analytics",
    description: "Detailed farm insights",
    href: "/analytics",
    icon: TrendingUp,
    color: "bg-purple-500",
  },
]

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, John!</h1>
          <p className="text-muted-foreground">Here's what's happening on your farm today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <div className="flex items-center gap-1 mt-1">
                        {stat.trend === "up" ? (
                          <TrendingUp className="h-4 w-4 text-green-500" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-500" />
                        )}
                        <span className={`text-sm ${stat.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                          {stat.change}
                        </span>
                      </div>
                    </div>
                    <stat.icon className="h-8 w-8 text-primary" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Revenue Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Revenue Trend</CardTitle>
              <CardDescription>Monthly revenue over the past 6 months</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`$${value}`, "Revenue"]} />
                  <Line type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Weather Widget */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sun className="h-5 w-5" />
                Weather Today
              </CardTitle>
              <CardDescription>Current conditions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Thermometer className="h-4 w-4 text-orange-500" />
                  <span className="text-sm">Temperature</span>
                </div>
                <span className="font-semibold">{weatherData.temperature}°C</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Droplets className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">Humidity</span>
                </div>
                <span className="font-semibold">{weatherData.humidity}%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Droplets className="h-4 w-4 text-cyan-500" />
                  <span className="text-sm">Rainfall</span>
                </div>
                <span className="font-semibold">{weatherData.rainfall}mm</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Wind className="h-4 w-4 text-gray-500" />
                  <span className="text-sm">Wind Speed</span>
                </div>
                <span className="font-semibold">{weatherData.windSpeed} km/h</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and tools</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickActions.map((action, index) => (
                <motion.div
                  key={action.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Link href={action.href}>
                    <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${action.color} text-white`}>
                            <action.icon className="h-5 w-5" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-sm">{action.title}</h3>
                            <p className="text-xs text-muted-foreground">{action.description}</p>
                          </div>
                          <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Crop Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Crop Performance</CardTitle>
              <CardDescription>Current yield vs targets</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {cropData.map((crop) => (
                  <div key={crop.crop} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{crop.crop}</span>
                      <span className="text-sm text-muted-foreground">
                        {crop.yield}% / {crop.target}%
                      </span>
                    </div>
                    <Progress value={crop.yield} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest updates and notifications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3">
                    <div
                      className={`w-2 h-2 rounded-full mt-2 ${
                        activity.status === "success"
                          ? "bg-green-500"
                          : activity.status === "warning"
                            ? "bg-yellow-500"
                            : "bg-blue-500"
                      }`}
                    />
                    <div className="flex-1">
                      <p className="text-sm">{activity.message}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="ghost" className="w-full mt-4">
                View All Activities
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
