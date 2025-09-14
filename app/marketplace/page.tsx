"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Navbar } from "@/components/navbar"
import { ShoppingCart, Search, Plus, Star, MapPin, Calendar, Truck } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useToast } from "@/hooks/use-toast"

const categories = ["All", "Vegetables", "Fruits", "Grains", "Herbs", "Dairy", "Organic"]
const sortOptions = ["Newest", "Price: Low to High", "Price: High to Low", "Rating", "Distance"]

const mockProducts = [
  {
    id: 1,
    name: "Fresh Organic Tomatoes",
    category: "Vegetables",
    price: 4.5,
    unit: "kg",
    farmer: "John Smith",
    location: "Springfield Farm",
    distance: "2.3 km",
    rating: 4.8,
    reviews: 24,
    image: "/fresh-organic-tomatoes.png",
    inStock: true,
    quantity: "500 kg available",
    harvestDate: "2 days ago",
    organic: true,
  },
  {
    id: 2,
    name: "Sweet Corn",
    category: "Vegetables",
    price: 3.2,
    unit: "kg",
    farmer: "Maria Garcia",
    location: "Sunny Valley Farm",
    distance: "5.1 km",
    rating: 4.6,
    reviews: 18,
    image: "/sweet-corn-fresh.jpg",
    inStock: true,
    quantity: "300 kg available",
    harvestDate: "1 day ago",
    organic: false,
  },
  {
    id: 3,
    name: "Premium Wheat",
    category: "Grains",
    price: 2.8,
    unit: "kg",
    farmer: "Robert Johnson",
    location: "Golden Fields",
    distance: "8.7 km",
    rating: 4.9,
    reviews: 31,
    image: "/premium-wheat-grain.jpg",
    inStock: true,
    quantity: "1000 kg available",
    harvestDate: "1 week ago",
    organic: false,
  },
  {
    id: 4,
    name: "Fresh Strawberries",
    category: "Fruits",
    price: 8.9,
    unit: "kg",
    farmer: "Lisa Chen",
    location: "Berry Patch Farm",
    distance: "3.5 km",
    rating: 4.7,
    reviews: 42,
    image: "/fresh-strawberries-red.jpg",
    inStock: true,
    quantity: "150 kg available",
    harvestDate: "Today",
    organic: true,
  },
  {
    id: 5,
    name: "Organic Spinach",
    category: "Vegetables",
    price: 6.5,
    unit: "kg",
    farmer: "David Wilson",
    location: "Green Leaf Farm",
    distance: "4.2 km",
    rating: 4.5,
    reviews: 15,
    image: "/organic-spinach-leaves.jpg",
    inStock: false,
    quantity: "Out of stock",
    harvestDate: "3 days ago",
    organic: true,
  },
  {
    id: 6,
    name: "Honey (Raw)",
    category: "Dairy",
    price: 12.0,
    unit: "jar",
    farmer: "Sarah Brown",
    location: "Bee Happy Farm",
    distance: "6.8 km",
    rating: 5.0,
    reviews: 28,
    image: "/raw-honey-jar.jpg",
    inStock: true,
    quantity: "50 jars available",
    harvestDate: "1 month ago",
    organic: true,
  },
]

export default function MarketplacePage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [sortBy, setSortBy] = useState("Newest")
  const [cart, setCart] = useState<any[]>([])
  const { toast } = useToast()

  const filteredProducts = mockProducts.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const addToCart = (product: any) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...prev, { ...product, quantity: 1 }]
    })
    toast({
      title: "Added to Cart",
      description: `${product.name} has been added to your cart.`,
    })
  }

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Marketplace</h1>
            <p className="text-muted-foreground">Fresh produce directly from local farmers</p>
          </div>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <Link href="/marketplace/new">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                List Product
              </Button>
            </Link>
            <Button variant="outline" className="relative bg-transparent">
              <ShoppingCart className="h-4 w-4 mr-2" />
              Cart
              {cartItemCount > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                  {cartItemCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  {product.organic && (
                    <Badge className="absolute top-2 left-2 bg-green-500 hover:bg-green-600">Organic</Badge>
                  )}
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-black/50 rounded-t-lg flex items-center justify-center">
                      <Badge variant="destructive">Out of Stock</Badge>
                    </div>
                  )}
                </div>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg">{product.name}</CardTitle>
                    <div className="text-right">
                      <div className="text-lg font-bold text-primary">${product.price.toFixed(2)}</div>
                      <div className="text-xs text-muted-foreground">per {product.unit}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{product.rating}</span>
                      <span className="text-sm text-muted-foreground">({product.reviews})</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>
                      {product.farmer} • {product.distance}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Harvested {product.harvestDate}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Truck className="h-4 w-4" />
                    <span>{product.quantity}</span>
                  </div>
                  <Button className="w-full" onClick={() => addToCart(product)} disabled={!product.inStock}>
                    {product.inStock ? "Add to Cart" : "Out of Stock"}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-muted-foreground">
              <ShoppingCart className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No products found matching your criteria.</p>
              <p className="text-sm">Try adjusting your search or filters.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
