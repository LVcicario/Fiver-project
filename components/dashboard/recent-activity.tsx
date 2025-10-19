"use client"

import { motion } from "framer-motion"
import { formatDistanceToNow } from "date-fns"
import { ShoppingCart, UserPlus, Package, Headset } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { activities } from "@/lib/mock-data"
import { getInitials, getAvatarColor } from "@/lib/utils"

const activityIcons = {
  sale: ShoppingCart,
  user: UserPlus,
  product: Package,
  system: Headset,
}

const activityColors = {
  sale: "bg-green-500",
  user: "bg-blue-500",
  product: "bg-purple-500",
  system: "bg-orange-500",
}

export function RecentActivity() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9, duration: 0.4 }}
    >
      <Card className="h-[600px] flex flex-col">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest actions and updates</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 overflow-hidden">
          <ScrollArea className="h-full pr-4">
            <div className="space-y-4">
              {activities.slice(0, 20).map((activity, index) => {
                const Icon = activityIcons[activity.type]
                const colorClass = activityColors[activity.type]

                return (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.3 }}
                    className="relative flex gap-4 pb-4 last:pb-0"
                  >
                    {/* Timeline line */}
                    {index !== activities.slice(0, 20).length - 1 && (
                      <div className="absolute left-5 top-12 h-full w-[2px] bg-border" />
                    )}

                    {/* Icon */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${colorClass}`}
                    >
                      <Icon className="h-5 w-5 text-white" />
                    </motion.div>

                    {/* Content */}
                    <div className="flex-1 space-y-1">
                      <motion.div
                        whileHover={{ x: 4 }}
                        className="flex items-start justify-between gap-2"
                      >
                        <div className="flex items-center gap-2">
                          <Avatar className={`h-8 w-8 ${getAvatarColor(activity.user)}`}>
                            <AvatarFallback className="text-white text-xs font-semibold">
                              {getInitials(activity.user)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium">{activity.user}</p>
                            <p className="text-sm text-muted-foreground">
                              {activity.action}
                            </p>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground whitespace-nowrap">
                          {formatDistanceToNow(new Date(activity.timestamp), {
                            addSuffix: true,
                          })}
                        </p>
                      </motion.div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </motion.div>
  )
}
