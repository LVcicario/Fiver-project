// Mock data for the dashboard

export interface Customer {
  id: string
  name: string
  email: string
  status: "active" | "inactive" | "pending"
  revenue: number
  joinDate: string
  avatar?: string
}

export interface Activity {
  id: string
  user: string
  action: string
  timestamp: string
  type: "sale" | "user" | "product" | "system"
}

export interface Transaction {
  id: string
  customer: string
  amount: number
  status: "completed" | "pending" | "failed"
  date: string
  product: string
}

// Generate realistic customer names
const firstNames = [
  "Sophie", "Alexandre", "Marie", "Thomas", "Emma", "Lucas", "Léa", "Hugo",
  "Chloé", "Louis", "Camille", "Arthur", "Julie", "Nathan", "Sarah", "Paul",
  "Laura", "Antoine", "Manon", "Nicolas", "Claire", "Pierre", "Alice", "Maxime",
  "Charlotte", "Julien", "Anaïs", "Benjamin", "Élise", "Mathieu", "Pauline",
  "Vincent", "Marine", "Romain", "Caroline", "David", "Océane", "Simon", "Lucie",
  "Gabriel", "Eva", "Guillaume", "Lisa", "Raphaël", "Mathilde", "Marc", "Jade",
  "Jean", "Nina", "François", "Louise"
]

const lastNames = [
  "Martin", "Bernard", "Dubois", "Thomas", "Robert", "Richard", "Petit", "Durand",
  "Leroy", "Moreau", "Simon", "Laurent", "Lefebvre", "Michel", "Garcia", "David",
  "Bertrand", "Roux", "Vincent", "Fournier", "Morel", "Girard", "André", "Lefèvre",
  "Mercier", "Dupont", "Lambert", "Bonnet", "François", "Martinez", "Legrand",
  "Garnier", "Faure", "Rousseau", "Blanc", "Guerin", "Muller", "Henry", "Roussel",
  "Nicolas", "Perrin", "Morin", "Mathieu", "Clément", "Gauthier", "Dumont",
  "Lopez", "Fontaine", "Chevalier", "Robin"
]

const products = [
  "Premium Plan",
  "Enterprise License",
  "Starter Package",
  "Professional Suite",
  "Advanced Tools",
  "Custom Solution",
  "Pro Membership",
  "Business Plan",
  "Developer Kit",
  "Analytics Package"
]

const actions = [
  "completed a purchase",
  "signed up for an account",
  "upgraded their plan",
  "requested a refund",
  "left a review",
  "contacted support",
  "downloaded a resource",
  "cancelled subscription",
  "renewed subscription",
  "updated profile"
]

// Generate random date within last 30 days
function getRandomDate(daysAgo: number = 30): string {
  const date = new Date()
  date.setDate(date.getDate() - Math.floor(Math.random() * daysAgo))
  return date.toISOString()
}

// Generate random number between min and max
function getRandomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

// Generate customers
export const customers: Customer[] = Array.from({ length: 100 }, (_, i) => {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)]
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)]
  const name = `${firstName} ${lastName}`
  const statuses: Array<"active" | "inactive" | "pending"> = ["active", "inactive", "pending"]

  return {
    id: `CUST-${String(i + 1).padStart(4, "0")}`,
    name,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
    status: statuses[Math.floor(Math.random() * statuses.length)],
    revenue: getRandomNumber(500, 50000),
    joinDate: getRandomDate(365),
  }
})

// Generate activities
export const activities: Activity[] = Array.from({ length: 50 }, (_, i) => {
  const customer = customers[Math.floor(Math.random() * customers.length)]
  const types: Array<"sale" | "user" | "product" | "system"> = ["sale", "user", "product", "system"]

  return {
    id: `ACT-${String(i + 1).padStart(4, "0")}`,
    user: customer.name,
    action: actions[Math.floor(Math.random() * actions.length)],
    timestamp: getRandomDate(7),
    type: types[Math.floor(Math.random() * types.length)],
  }
})

// Generate transactions
export const transactions: Transaction[] = Array.from({ length: 150 }, (_, i) => {
  const customer = customers[Math.floor(Math.random() * customers.length)]
  const statuses: Array<"completed" | "pending" | "failed"> = ["completed", "pending", "failed"]

  return {
    id: `TRX-${String(i + 1).padStart(6, "0")}`,
    customer: customer.name,
    amount: getRandomNumber(50, 5000),
    status: statuses[Math.floor(Math.random() * statuses.length)],
    date: getRandomDate(30),
    product: products[Math.floor(Math.random() * products.length)],
  }
})

// Chart data
export const revenueData = Array.from({ length: 12 }, (_, i) => ({
  month: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
  revenue: getRandomNumber(45000, 85000),
  expenses: getRandomNumber(20000, 45000),
}))

export const userGrowthData = Array.from({ length: 7 }, (_, i) => ({
  day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i],
  users: getRandomNumber(1200, 2800),
  activeUsers: getRandomNumber(800, 2000),
}))

export const trafficSourcesData = [
  { name: "Direct", value: 4500, fill: "#8B5CF6" },
  { name: "Organic Search", value: 3200, fill: "#3B82F6" },
  { name: "Social Media", value: 2100, fill: "#10B981" },
  { name: "Referral", value: 1800, fill: "#F59E0B" },
  { name: "Email", value: 900, fill: "#EF4444" },
]

export const conversionData = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  visitors: getRandomNumber(800, 1500),
  conversions: getRandomNumber(80, 250),
}))

// Stats
export const stats = {
  totalRevenue: 127500,
  revenueChange: 12.5,
  activeUsers: 12847,
  usersChange: 8.3,
  totalOrders: 3429,
  ordersChange: -2.1,
  conversionRate: 3.24,
  conversionChange: 0.8,
}

// Notifications
export const notifications = [
  {
    id: "1",
    title: "New order received",
    description: "Order #12847 from Sophie Martin",
    time: "2m ago",
    read: false,
  },
  {
    id: "2",
    title: "Payment processed",
    description: "€2,450 received from Alexandre Dubois",
    time: "1h ago",
    read: false,
  },
  {
    id: "3",
    title: "New user registered",
    description: "Marie Thomas joined the platform",
    time: "3h ago",
    read: true,
  },
  {
    id: "4",
    title: "Subscription upgraded",
    description: "Lucas Bernard upgraded to Premium",
    time: "5h ago",
    read: true,
  },
]
