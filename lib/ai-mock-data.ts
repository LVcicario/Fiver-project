// Mock data for AI Marketing Agent

export interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: string
  suggestions?: string[]
}

export interface ContentSuggestion {
  id: string
  type: "blog" | "social" | "email" | "ad"
  title: string
  description: string
  tone: string
  platform?: string
  status: "generated" | "pending" | "approved"
}

export interface GeneratedContent {
  id: string
  type: "blog" | "social" | "email" | "ad"
  title: string
  content: string
  platform?: string
  performance?: {
    views: number
    engagement: number
    clicks: number
  }
  createdAt: string
}

export interface AIMetrics {
  totalGenerated: number
  avgEngagement: number
  timesSaved: number
  contentScore: number
}

// Chat conversation
export const chatMessages: ChatMessage[] = [
  {
    id: "1",
    role: "assistant",
    content: "Bonjour ! Je suis votre assistant IA marketing. Je peux vous aider à créer du contenu engageant, analyser vos performances et optimiser votre stratégie. Comment puis-je vous aider aujourd'hui ?",
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    id: "2",
    role: "user",
    content: "J'ai besoin d'idées pour des posts LinkedIn sur l'IA dans le marketing digital",
    timestamp: new Date(Date.now() - 1000 * 60 * 28).toISOString(),
  },
  {
    id: "3",
    role: "assistant",
    content: "Excellente idée ! Voici 3 angles différents pour des posts LinkedIn percutants sur l'IA en marketing :\n\n1. **L'IA comme Co-Pilote Créatif** : Comment l'IA augmente la créativité plutôt que de la remplacer\n2. **ROI de l'IA** : Études de cas réels montrant +150% d'engagement\n3. **Futur du Marketing** : Les 5 tendances IA à surveiller en 2025\n\nSouhaitez-vous que je développe l'un de ces angles ?",
    timestamp: new Date(Date.now() - 1000 * 60 * 27).toISOString(),
    suggestions: [
      "Développe l'angle ROI",
      "Crée un post sur les tendances 2025",
      "Génère un carrousel LinkedIn"
    ]
  },
  {
    id: "4",
    role: "user",
    content: "Développe l'angle ROI avec des données concrètes",
    timestamp: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
  },
  {
    id: "5",
    role: "assistant",
    content: "Parfait ! Voici un post LinkedIn complet avec données :\n\n🎯 **L'IA en Marketing : Les Chiffres Qui Parlent**\n\nEn 2024, nos clients ont multiplié leurs résultats par 2.5 grâce à l'IA :\n\n📊 Résultats mesurés :\n• +165% d'engagement sur le contenu généré\n• -70% de temps de création\n• +240% de leads qualifiés\n• ROI moyen : 3.8x en 6 mois\n\n💡 Les 3 cas d'usage qui marchent :\n1. Personnalisation à grande échelle\n2. Optimisation des campagnes en temps réel\n3. Analyse prédictive des tendances\n\nLe secret ? Combiner l'IA avec l'expertise humaine.\n\n👉 Quelle est votre expérience avec l'IA en marketing ?\n\n#IA #Marketing #ROI #Digital",
    timestamp: new Date(Date.now() - 1000 * 60 * 23).toISOString(),
    suggestions: [
      "Crée une version courte pour Twitter",
      "Génère un carrousel avec ces stats",
      "Adapte pour une newsletter"
    ]
  },
]

// Content suggestions
export const contentSuggestions: ContentSuggestion[] = [
  {
    id: "1",
    type: "blog",
    title: "Comment l'IA transforme le Marketing de Contenu",
    description: "Article de fond sur l'impact de l'IA dans la création de contenu",
    tone: "Professionnel, informatif",
    status: "pending",
  },
  {
    id: "2",
    type: "social",
    title: "Thread Twitter : 10 outils IA pour marketeurs",
    description: "Thread viral présentant les meilleurs outils IA",
    tone: "Dynamique, concis",
    platform: "Twitter",
    status: "generated",
  },
  {
    id: "3",
    type: "email",
    title: "Newsletter : Les tendances IA Q2 2025",
    description: "Analyse des dernières tendances avec insights actionnables",
    tone: "Conversationnel, expert",
    status: "approved",
  },
  {
    id: "4",
    type: "ad",
    title: "Campagne LinkedIn Ads : Formation IA Marketing",
    description: "3 variations d'annonces avec A/B testing",
    tone: "Persuasif, orienté ROI",
    platform: "LinkedIn",
    status: "pending",
  },
  {
    id: "5",
    type: "social",
    title: "Carrousel Instagram : IA vs Humain en Marketing",
    description: "10 slides visuels comparant les approches",
    tone: "Visuel, accessible",
    platform: "Instagram",
    status: "generated",
  },
]

// Generated content library
export const generatedContent: GeneratedContent[] = [
  {
    id: "1",
    type: "blog",
    title: "L'Avenir du Marketing : IA et Créativité Humaine",
    content: "L'intelligence artificielle révolutionne le marketing digital, mais pas comme vous le pensez...",
    performance: {
      views: 12500,
      engagement: 8.5,
      clicks: 450,
    },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
  },
  {
    id: "2",
    type: "social",
    title: "Post LinkedIn : ROI de l'IA",
    content: "🎯 L'IA en Marketing : Les Chiffres Qui Parlent...",
    platform: "LinkedIn",
    performance: {
      views: 45000,
      engagement: 12.3,
      clicks: 1200,
    },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
  {
    id: "3",
    type: "email",
    title: "Newsletter Hebdo : Tips IA Marketing",
    content: "Bonjour ! Cette semaine, découvrez comment automatiser votre content marketing...",
    performance: {
      views: 8200,
      engagement: 24.5,
      clicks: 2010,
    },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
  },
]

// AI Metrics
export const aiMetrics: AIMetrics = {
  totalGenerated: 247,
  avgEngagement: 15.7,
  timesSaved: 156,
  contentScore: 8.9,
}

// Quick prompts
export const quickPrompts = [
  "Génère un post LinkedIn viral",
  "Crée un thread Twitter sur l'IA",
  "Écris une newsletter engageante",
  "Optimise mon contenu pour le SEO",
  "Analyse les tendances du moment",
  "Crée une campagne publicitaire",
]

// Performance data for charts
export const performanceData = Array.from({ length: 7 }, (_, i) => ({
  day: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"][i],
  generated: Math.floor(Math.random() * 20) + 10,
  engagement: Math.floor(Math.random() * 15) + 8,
  clicks: Math.floor(Math.random() * 500) + 200,
}))

export const contentTypeData = [
  { name: "Blog Posts", value: 45, fill: "#06B6D4" },
  { name: "Social Media", value: 85, fill: "#14B8A6" },
  { name: "Emails", value: 32, fill: "#10B981" },
  { name: "Ads", value: 28, fill: "#22D3EE" },
]
