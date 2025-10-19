"use client"

import { useEffect, useState } from "react"
import { motion, useSpring, useTransform } from "framer-motion"
import { TrendingUp, TrendingDown, DollarSign, Users, ShoppingCart, Target } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { stats } from "@/lib/mock-data"

interface StatCardProps {
  title: string
  value: number
  change: number
  icon: React.ElementType
  format?: "currency" | "number" | "percentage"
  gradient: string
  index: number
}

function AnimatedNumber({ value, format = "number" }: { value: number; format?: "currency" | "number" | "percentage" }) {
  const spring = useSpring(0, { stiffness: 75, damping: 15 })
  const display = useTransform(spring, (current) => {
    if (format === "currency") {
      return `€${Math.floor(current).toLocaleString()}`
    } else if (format === "percentage") {
      return `${current.toFixed(2)}%`
    }
    return Math.floor(current).toLocaleString()
  })

  useEffect(() => {
    spring.set(value)
  }, [spring, value])

  return <motion.span>{display}</motion.span>
}

function StatCard({ title, value, change, icon: Icon, format = "number", gradient, index }: StatCardProps) {
  const isPositive = change >= 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="group"
    >
      <Card className="relative overflow-hidden border-2 transition-all hover:shadow-lg hover:shadow-purple-500/10">
        {/* Gradient Border Effect */}
        <div className={cn("absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity", gradient)} />
        <div className="absolute inset-[2px] bg-card rounded-[calc(var(--radius)-2px)]" />

        <CardHeader className="relative flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {title}
          </CardTitle>
          <motion.div
            whileHover={{ rotate: 360, scale: 1.2 }}
            transition={{ duration: 0.5 }}
            className={cn(
              "p-2 rounded-lg",
              gradient
            )}
          >
            <Icon className="h-4 w-4 text-white" />
          </motion.div>
        </CardHeader>

        <CardContent className="relative">
          <div className="text-3xl font-bold font-mono">
            <AnimatedNumber value={value} format={format} />
          </div>

          <div className="flex items-center gap-2 mt-2">
            <Badge
              variant={isPositive ? "success" : "destructive"}
              className="gap-1"
            >
              {isPositive ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
              {Math.abs(change)}%
            </Badge>
            <span className="text-xs text-muted-foreground">
              vs last month
            </span>
          </div>

          {/* Mini Sparkline Effect */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: index * 0.1 + 0.3, duration: 0.6 }}
            className="mt-4 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full origin-left"
          />
        </CardContent>
      </Card>
    </motion.div>
  )
}

export function StatsCards() {
  const cards = [
    {
      title: "Total Revenue",
      value: stats.totalRevenue,
      change: stats.revenueChange,
      icon: DollarSign,
      format: "currency" as const,
      gradient: "bg-gradient-to-br from-purple-500 to-purple-600",
    },
    {
      title: "Active Users",
      value: stats.activeUsers,
      change: stats.usersChange,
      icon: Users,
      format: "number" as const,
      gradient: "bg-gradient-to-br from-blue-500 to-blue-600",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders,
      change: stats.ordersChange,
      icon: ShoppingCart,
      format: "number" as const,
      gradient: "bg-gradient-to-br from-green-500 to-green-600",
    },
    {
      title: "Conversion Rate",
      value: stats.conversionRate,
      change: stats.conversionChange,
      icon: Target,
      format: "percentage" as const,
      gradient: "bg-gradient-to-br from-orange-500 to-orange-600",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => (
        <StatCard key={card.title} {...card} index={index} />
      ))}
    </div>
  )
}
