"use client"

import { motion } from "framer-motion"
import { FileText, Twitter, Mail, Megaphone, CheckCircle2, Clock, Sparkles } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { contentSuggestions } from "@/lib/ai-mock-data"
import { cn } from "@/lib/utils"

const typeIcons = {
  blog: FileText,
  social: Twitter,
  email: Mail,
  ad: Megaphone,
}

const typeColors = {
  blog: "from-cyan-500 to-cyan-600",
  social: "from-teal-500 to-teal-600",
  email: "from-emerald-500 to-emerald-600",
  ad: "from-cyan-600 to-teal-600",
}

const statusInfo = {
  generated: { label: "Généré", icon: CheckCircle2, color: "bg-emerald-500" },
  pending: { label: "En attente", icon: Clock, color: "bg-amber-500" },
  approved: { label: "Approuvé", icon: CheckCircle2, color: "bg-cyan-500" },
}

export function ContentSuggestions() {
  return (
    <Card className="h-[700px] flex flex-col border-2 border-cyan-200/50 dark:border-cyan-800/50">
      <CardHeader className="border-b border-cyan-200/50 dark:border-cyan-800/50 bg-gradient-to-r from-cyan-500/10 to-teal-500/10">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
          <CardTitle className="bg-gradient-to-r from-cyan-600 to-teal-600 dark:from-cyan-400 dark:to-teal-400 bg-clip-text text-transparent">
            Suggestions de Contenu
          </CardTitle>
        </div>
        <p className="text-sm text-muted-foreground">
          Idées générées par l'IA pour vous
        </p>
      </CardHeader>

      <CardContent className="flex-1 overflow-hidden p-0">
        <ScrollArea className="h-full p-4">
          <div className="space-y-3">
            {contentSuggestions.map((suggestion, index) => {
              const Icon = typeIcons[suggestion.type]
              const gradient = typeColors[suggestion.type]
              const status = statusInfo[suggestion.status]
              const StatusIcon = status.icon

              return (
                <motion.div
                  key={suggestion.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 4 }}
                  className="group cursor-pointer"
                >
                  <Card className="border-2 border-cyan-200/50 dark:border-cyan-800/50 hover:border-cyan-400 dark:hover:border-cyan-600 transition-all hover:shadow-lg hover:shadow-cyan-500/10">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <motion.div
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                          className={cn(
                            "p-2 rounded-lg bg-gradient-to-br shrink-0",
                            gradient
                          )}
                        >
                          <Icon className="h-4 w-4 text-white" />
                        </motion.div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <h4 className="font-medium text-sm leading-tight">
                              {suggestion.title}
                            </h4>
                            <div className={cn(
                              "flex items-center gap-1 px-2 py-0.5 rounded-full text-white text-xs",
                              status.color
                            )}>
                              <StatusIcon className="h-3 w-3" />
                              <span>{status.label}</span>
                            </div>
                          </div>

                          <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                            {suggestion.description}
                          </p>

                          <div className="flex items-center gap-2 flex-wrap">
                            <Badge
                              variant="outline"
                              className="text-xs border-cyan-200 dark:border-cyan-800 text-cyan-700 dark:text-cyan-300"
                            >
                              {suggestion.tone}
                            </Badge>
                            {suggestion.platform && (
                              <Badge
                                variant="outline"
                                className="text-xs border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300"
                              >
                                {suggestion.platform}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
