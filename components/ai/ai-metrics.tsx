"use client"

import { motion } from "framer-motion"
import { FileCheck, TrendingUp, Clock, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { aiMetrics } from "@/lib/ai-mock-data"

const metrics = [
  {
    label: "Contenus Générés",
    value: aiMetrics.totalGenerated,
    icon: FileCheck,
    gradient: "from-cyan-500 to-cyan-600",
    suffix: "",
  },
  {
    label: "Engagement Moyen",
    value: aiMetrics.avgEngagement,
    icon: TrendingUp,
    gradient: "from-teal-500 to-teal-600",
    suffix: "%",
  },
  {
    label: "Heures Économisées",
    value: aiMetrics.timesSaved,
    icon: Clock,
    gradient: "from-emerald-500 to-emerald-600",
    suffix: "h",
  },
  {
    label: "Score Qualité",
    value: aiMetrics.contentScore,
    icon: Award,
    gradient: "from-cyan-600 to-teal-600",
    suffix: "/10",
  },
]

export function AIMetrics() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, index) => {
        const Icon = metric.icon

        return (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4, scale: 1.02 }}
          >
            <Card className="border-2 border-cyan-200/50 dark:border-cyan-800/50 hover:border-cyan-400 dark:hover:border-cyan-600 transition-all hover:shadow-lg hover:shadow-cyan-500/10 relative overflow-hidden">
              <div className={`absolute inset-0 bg-gradient-to-br ${metric.gradient} opacity-5`} />

              <CardContent className="p-6 relative">
                <div className="flex items-center justify-between mb-4">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className={`p-3 rounded-xl bg-gradient-to-br ${metric.gradient}`}
                  >
                    <Icon className="h-5 w-5 text-white" />
                  </motion.div>
                </div>

                <div className="space-y-1">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
                    className="text-3xl font-bold font-mono bg-gradient-to-r from-cyan-600 to-teal-600 dark:from-cyan-400 dark:to-teal-400 bg-clip-text text-transparent"
                  >
                    {metric.value}{metric.suffix}
                  </motion.div>
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                </div>

                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: index * 0.1 + 0.5, duration: 0.6 }}
                  className={`mt-4 h-1 bg-gradient-to-r ${metric.gradient} rounded-full origin-left`}
                />
              </CardContent>
            </Card>
          </motion.div>
        )
      })}
    </div>
  )
}
