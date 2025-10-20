"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, Sparkles, User, Bot } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { chatMessages, quickPrompts } from "@/lib/ai-mock-data"
import { cn } from "@/lib/utils"

export function ChatInterface() {
  const [messages, setMessages] = useState(chatMessages)
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = () => {
    if (!inputValue.trim()) return

    const userMessage = {
      id: String(Date.now()),
      role: "user" as const,
      content: inputValue,
      timestamp: new Date().toISOString(),
    }

    setMessages([...messages, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: String(Date.now() + 1),
        role: "assistant" as const,
        content: "Je génère du contenu optimisé pour vous... ✨",
        timestamp: new Date().toISOString(),
        suggestions: [
          "Affine cette idée",
          "Génère plus d'exemples",
          "Crée une version courte"
        ]
      }
      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
    }, 2000)
  }

  const handleQuickPrompt = (prompt: string) => {
    setInputValue(prompt)
  }

  return (
    <Card className="flex flex-col h-[700px] bg-gradient-to-br from-cyan-50/50 to-teal-50/50 dark:from-cyan-950/20 dark:to-teal-950/20 border-2 border-cyan-200/50 dark:border-cyan-800/50">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-cyan-200/50 dark:border-cyan-800/50 bg-gradient-to-r from-cyan-500/10 to-teal-500/10">
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="p-2 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500"
        >
          <Sparkles className="h-5 w-5 text-white" />
        </motion.div>
        <div>
          <h3 className="font-semibold text-lg bg-gradient-to-r from-cyan-600 to-teal-600 dark:from-cyan-400 dark:to-teal-400 bg-clip-text text-transparent">
            Agent IA Marketing
          </h3>
          <p className="text-xs text-muted-foreground">
            Propulsé par GPT-4 Turbo
          </p>
        </div>
        <Badge className="ml-auto bg-gradient-to-r from-cyan-500 to-teal-500 text-white border-0">
          En ligne
        </Badge>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="space-y-4">
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "flex gap-3",
                message.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              {message.role === "assistant" && (
                <div className="p-2 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 h-fit">
                  <Bot className="h-4 w-4 text-white" />
                </div>
              )}

              <div className={cn(
                "max-w-[80%] space-y-2",
                message.role === "user" ? "items-end" : "items-start"
              )}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={cn(
                    "p-4 rounded-2xl shadow-sm",
                    message.role === "user"
                      ? "bg-gradient-to-br from-cyan-500 to-teal-500 text-white"
                      : "bg-white dark:bg-slate-800 border border-cyan-200/50 dark:border-cyan-800/50"
                  )}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                </motion.div>

                {message.suggestions && (
                  <div className="flex flex-wrap gap-2">
                    {message.suggestions.map((suggestion, idx) => (
                      <motion.button
                        key={idx}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + idx * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleQuickPrompt(suggestion)}
                        className="text-xs px-3 py-1.5 rounded-full bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-200 dark:hover:bg-cyan-900/50 transition-colors"
                      >
                        {suggestion}
                      </motion.button>
                    ))}
                  </div>
                )}
              </div>

              {message.role === "user" && (
                <div className="p-2 rounded-full bg-gradient-to-br from-slate-500 to-slate-600 h-fit">
                  <User className="h-4 w-4 text-white" />
                </div>
              )}
            </motion.div>
          ))}

          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-3"
            >
              <div className="p-2 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500">
                <Bot className="h-4 w-4 text-white" />
              </div>
              <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-cyan-200/50 dark:border-cyan-800/50">
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ y: [0, -8, 0] }}
                      transition={{
                        duration: 0.6,
                        repeat: Infinity,
                        delay: i * 0.2,
                      }}
                      className="w-2 h-2 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </ScrollArea>

      {/* Quick Prompts */}
      <div className="px-4 py-2 border-t border-cyan-200/50 dark:border-cyan-800/50">
        <ScrollArea className="w-full">
          <div className="flex gap-2">
            {quickPrompts.map((prompt, idx) => (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleQuickPrompt(prompt)}
                className="text-xs px-3 py-1.5 rounded-full bg-gradient-to-r from-cyan-500/10 to-teal-500/10 text-cyan-700 dark:text-cyan-300 hover:from-cyan-500/20 hover:to-teal-500/20 transition-all whitespace-nowrap border border-cyan-200/50 dark:border-cyan-800/50"
              >
                {prompt}
              </motion.button>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Input */}
      <div className="p-4 border-t border-cyan-200/50 dark:border-cyan-800/50">
        <div className="flex gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Décrivez votre besoin en contenu..."
            className="flex-1 bg-white dark:bg-slate-800 border-cyan-200 dark:border-cyan-800 focus:border-cyan-500 dark:focus:border-cyan-500"
          />
          <Button
            onClick={handleSend}
            className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
