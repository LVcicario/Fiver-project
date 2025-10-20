"use client"

import { motion } from "framer-motion"
import { FileText, Twitter, Mail, Eye, ThumbsUp, MousePointerClick } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { generatedContent } from "@/lib/ai-mock-data"
import { formatDistanceToNow } from "date-fns"
import { fr } from "date-fns/locale"

const typeIcons = {
  blog: FileText,
  social: Twitter,
  email: Mail,
  ad: MousePointerClick,
}

const typeColors = {
  blog: "from-cyan-500 to-cyan-600",
  social: "from-teal-500 to-teal-600",
  email: "from-emerald-500 to-emerald-600",
  ad: "from-cyan-600 to-teal-600",
}

export function GeneratedContent() {
  return (
    <Card className="border-2 border-cyan-200/50 dark:border-cyan-800/50">
      <CardHeader className="border-b border-cyan-200/50 dark:border-cyan-800/50 bg-gradient-to-r from-cyan-500/10 to-teal-500/10">
        <CardTitle className="bg-gradient-to-r from-cyan-600 to-teal-600 dark:from-cyan-400 dark:to-teal-400 bg-clip-text text-transparent">
          Contenu Récemment Généré
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Vos dernières créations optimisées par l'IA
        </p>
      </CardHeader>

      <CardContent className="p-0">
        <ScrollArea className="h-[400px] p-4">
          <div className="space-y-3">
            {generatedContent.map((content, index) => {
              const Icon = typeIcons[content.type]
              const gradient = typeColors[content.type]

              return (
                <motion.div
                  key={content.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="group cursor-pointer"
                >
                  <Card className="border-2 border-cyan-200/50 dark:border-cyan-800/50 hover:border-cyan-400 dark:hover:border-cyan-600 transition-all hover:shadow-lg hover:shadow-cyan-500/10">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <motion.div
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                          className={`p-2 rounded-lg bg-gradient-to-br ${gradient} shrink-0`}
                        >
                          <Icon className="h-4 w-4 text-white" />
                        </motion.div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <div>
                              <h4 className="font-medium text-sm leading-tight mb-1">
                                {content.title}
                              </h4>
                              <p className="text-xs text-muted-foreground">
                                {formatDistanceToNow(new Date(content.createdAt), {
                                  addSuffix: true,
                                  locale: fr,
                                })}
                              </p>
                            </div>
                            {content.platform && (
                              <Badge
                                variant="outline"
                                className="text-xs border-cyan-200 dark:border-cyan-800 text-cyan-700 dark:text-cyan-300"
                              >
                                {content.platform}
                              </Badge>
                            )}
                          </div>

                          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                            {content.content}
                          </p>

                          {content.performance && (
                            <div className="flex items-center gap-4 text-xs">
                              <div className="flex items-center gap-1 text-muted-foreground">
                                <Eye className="h-3 w-3" />
                                <span>{content.performance.views.toLocaleString()}</span>
                              </div>
                              <div className="flex items-center gap-1 text-muted-foreground">
                                <ThumbsUp className="h-3 w-3" />
                                <span>{content.performance.engagement}%</span>
                              </div>
                              <div className="flex items-center gap-1 text-muted-foreground">
                                <MousePointerClick className="h-3 w-3" />
                                <span>{content.performance.clicks}</span>
                              </div>
                            </div>
                          )}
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
