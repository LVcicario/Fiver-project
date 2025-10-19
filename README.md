# 🚀 Admin Dashboard - Modern & Spectacular

Un dashboard admin moderne et visuellement spectaculaire construit avec Next.js 14+ App Router, shadcn/ui, Framer Motion, et Recharts.

![Dashboard Preview](https://img.shields.io/badge/Next.js-14+-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3+-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Fonctionnalités

### 🎨 Design & Animations
- **Sidebar animée** avec collapse/expand et animations Framer Motion
- **Header moderne** avec search bar animée, notifications, et dark mode toggle
- **Stats Cards** avec nombres animés, gradients, et effets 3D au hover
- **Graphiques spectaculaires** (Area, Bar, Pie, Line) avec animations fluides
- **Data Table avancée** avec sorting, filtering, pagination et row animations
- **Recent Activity Feed** avec timeline verticale et animations staggered

### 🛠️ Stack Technique
- **Next.js 14+** avec App Router et Server Components
- **TypeScript** pour un code type-safe
- **shadcn/ui** pour des composants UI modernes et accessibles
- **Framer Motion** pour des animations fluides et professionnelles
- **Recharts** pour des graphiques interactifs et responsives
- **TanStack Table v8** pour une data table avancée
- **next-themes** pour le dark mode
- **Tailwind CSS** pour le styling
- **Lucide Icons** pour des icônes cohérentes

### 🎯 Fonctionnalités Techniques
- **Dark Mode** complet avec transitions smooth
- **Animations partout** : page transitions, hover effects, loading states
- **Responsive Design** : optimisé pour desktop et mobile
- **100+ lignes de données mock** réalistes
- **Type-safe** avec TypeScript strict
- **Performance optimisée** avec lazy loading et code splitting

## 📦 Installation

### Prérequis
- Node.js 18+
- npm ou pnpm

### Étapes

1. **Cloner le repository**
```bash
git clone <repository-url>
cd Fiver-project
```

2. **Installer les dépendances**
```bash
npm install
# ou
pnpm install
```

3. **Lancer le serveur de développement**
```bash
npm run dev
# ou
pnpm dev
```

4. **Ouvrir le navigateur**
```
http://localhost:3000
```

Le dashboard sera automatiquement redirigé vers `/dashboard`.

## 🏗️ Structure du Projet

```
/app
  /dashboard
    /analytics      # Page Analytics avec graphiques détaillés
    /customers      # Page Customers avec data table
    /products       # Page Products
    /settings       # Page Settings
    layout.tsx      # Layout du dashboard (Sidebar + Header)
    page.tsx        # Page principale du dashboard
  layout.tsx        # Layout racine avec ThemeProvider
  page.tsx          # Redirection vers /dashboard
  globals.css       # Styles globaux et variables CSS

/components
  /dashboard
    sidebar.tsx           # Sidebar animée avec navigation
    header.tsx            # Header avec search, notifications, user menu
    stats-cards.tsx       # Stats cards avec animations
    charts.tsx            # Graphiques Recharts
    data-table.tsx        # Data table TanStack Table
    recent-activity.tsx   # Activity feed avec timeline
  /ui                     # Composants shadcn/ui
    button.tsx
    card.tsx
    badge.tsx
    avatar.tsx
    input.tsx
    ... (tous les composants shadcn)
  theme-provider.tsx      # Provider next-themes

/lib
  utils.ts          # Fonctions utilitaires (cn, formatters, etc.)
  mock-data.ts      # Données mock réalistes (100+ customers, activities, etc.)

/public             # Assets statiques

next.config.js      # Configuration Next.js
tailwind.config.ts  # Configuration Tailwind CSS
tsconfig.json       # Configuration TypeScript
components.json     # Configuration shadcn/ui
```

## 🎨 Palette de Couleurs

- **Primary Gradient**: Purple (#8B5CF6) → Blue (#3B82F6)
- **Success**: Green (#10B981)
- **Warning**: Amber (#F59E0B)
- **Danger**: Red (#EF4444)
- **Background**: Slate-50 (light) / Slate-950 (dark)
- **Cards**: White (light) / Slate-900 (dark)

## 📊 Pages Disponibles

1. **Dashboard** (`/dashboard`)
   - 4 Stats Cards avec animations
   - 4 Graphiques (Revenue, User Growth, Traffic Sources, Conversion)
   - Data Table avec 100 customers
   - Recent Activity Feed

2. **Analytics** (`/dashboard/analytics`)
   - Vue détaillée des graphiques
   - Métriques de performance

3. **Customers** (`/dashboard/customers`)
   - Data table complète avec tous les customers
   - Filtering, sorting, pagination

4. **Products** (`/dashboard/products`)
   - Page de gestion des produits

5. **Settings** (`/dashboard/settings`)
   - Paramètres de profil
   - Préférences de notifications

## 🎭 Animations

Toutes les animations sont gérées par **Framer Motion** :

- **Page Transitions**: Fade + slide
- **Sidebar**: Slide-in au mount, collapse/expand smooth
- **Stats Cards**: Staggered entrance, 3D hover effects, animated numbers
- **Graphiques**: Animations de chargement progressives
- **Data Table**: Row animations staggered
- **Activity Feed**: Timeline dots et fade-in animations
- **Buttons**: Hover scale, tap scale
- **Dark Mode Toggle**: Rotate animations

## 🌙 Dark Mode

Le dark mode est implémenté avec **next-themes** et est persistant. Il peut être togglé via :
- Le bouton dans le Header (Sun/Moon icon)
- Suit automatiquement les préférences système

## 📱 Responsive Design

- **Desktop** (1920x1080+): Layout optimal avec sidebar fixe
- **Tablet** (768px-1024px): Grid adaptatif, sidebar collapsée
- **Mobile** (< 768px): Sidebar en overlay, single column layout

## 🚀 Build & Deployment

### Build de production
```bash
npm run build
```

### Lancer en production
```bash
npm start
```

### Lint
```bash
npm run lint
```

## 🎯 Optimisations

- **Lazy Loading**: Charts et composants lourds
- **Code Splitting**: Automatique avec Next.js App Router
- **Memoization**: React.memo sur composants lourds
- **Responsive Images**: Next/Image pour optimisation automatique
- **Font Optimization**: Inter via next/font

## 📸 Screenshots

Pour obtenir les meilleures captures d'écran :

1. Ouvrir le dashboard en mode dark (`/dashboard`)
2. Résolution recommandée : 1920x1080
3. Activer le dark mode pour un rendu spectaculaire
4. Naviguer vers différentes pages pour varier les screenshots

## 🎨 Personnalisation

### Changer les couleurs
Modifier les variables CSS dans `app/globals.css` :
```css
:root {
  --primary: ...;
  --secondary: ...;
}
```

### Modifier les animations
Ajuster les paramètres Framer Motion dans chaque composant.

### Ajouter des données
Modifier `lib/mock-data.ts` pour ajouter plus de données ou changer les existantes.

## 🐛 Troubleshooting

### Le serveur ne démarre pas
```bash
rm -rf node_modules
npm install
npm run dev
```

### Erreurs TypeScript
```bash
npm run build
```
Vérifier les erreurs et les corriger.

### Dark mode ne fonctionne pas
Vérifier que `ThemeProvider` est bien dans le layout racine.

## 📝 License

Ce projet est créé pour des fins de démonstration et de screenshots.

## 🙏 Remerciements

- [Next.js](https://nextjs.org/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Recharts](https://recharts.org/)
- [TanStack Table](https://tanstack.com/table)
- [Tailwind CSS](https://tailwindcss.com/)

---

**Made with ❤️ using Next.js 14+ and shadcn/ui**
