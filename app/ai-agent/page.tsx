import { Sparkles } from "lucide-react"
import { ChatInterface } from "@/components/ai/chat-interface"
import { ContentSuggestions } from "@/components/ai/content-suggestions"
import { AIMetrics } from "@/components/ai/ai-metrics"
import { GeneratedContent } from "@/components/ai/generated-content"
import { PerformanceCharts } from "@/components/ai/performance-charts"

export default function AIAgentPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50/30 to-teal-50/30 dark:from-slate-950 dark:via-cyan-950/20 dark:to-teal-950/20">
      <div className="container mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-cyan-500 to-teal-500 shadow-lg shadow-cyan-500/20">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-teal-600 dark:from-cyan-400 dark:to-teal-400 bg-clip-text text-transparent">
              Agent IA Marketing
            </h1>
            <p className="text-muted-foreground mt-1">
              Votre assistant intelligent pour créer du contenu engageant et performant
            </p>
          </div>
        </div>

        {/* Metrics */}
        <AIMetrics />

        {/* Main Content */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Chat Interface */}
          <div className="lg:col-span-2">
            <ChatInterface />
          </div>

          {/* Suggestions */}
          <div className="lg:col-span-1">
            <ContentSuggestions />
          </div>
        </div>

        {/* Performance Charts */}
        <PerformanceCharts />

        {/* Generated Content */}
        <GeneratedContent />
      </div>
    </div>
  )
}
