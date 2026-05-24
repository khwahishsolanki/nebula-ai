# 🌌 Nebula AI — Cosmic Astrology Intelligence

A production-ready, AI-powered astrology web app built with Next.js 14, TypeScript, Tailwind CSS, shadcn/ui, and Framer Motion. Dark cosmic UI with a full suite of astrology features.

## ✨ Features

| Feature | Description |
|--------|-------------|
| 🏠 **Landing Page** | Animated hero with zodiac wheel, feature grid, and CTAs |
| 🔐 **Mock Auth** | Sign in / sign up flow with zodiac sign picker |
| 📊 **Dashboard** | Daily horoscope tabs, cosmic stats, moon phase tracker |
| ⭐ **Birth Chart** | Interactive natal chart wheel with planet insights |
| 💞 **Compatibility** | Zodiac sign compatibility with animated score reveal |
| 🤖 **AI Chat** | Context-aware mock AI responses, quick prompts |
| 📚 **Explore** | Articles, planet reference, zodiac sign table |
| ⚙️ **Settings** | Profile, notifications, appearance, privacy controls |

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🛠 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + custom cosmic CSS
- **Components:** shadcn/ui (custom themed)
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Fonts:** Cormorant Garamond + DM Sans

## 📁 Project Structure

```
nebula-ai/
├── app/
│   ├── page.tsx              # Landing page
│   ├── auth/page.tsx         # Authentication
│   ├── dashboard/page.tsx    # Main dashboard
│   ├── birth-chart/page.tsx  # Natal chart
│   ├── compatibility/page.tsx# Sign compatibility
│   ├── chat/page.tsx         # AI astrology chat
│   ├── explore/page.tsx      # Articles & reference
│   └── settings/page.tsx     # User settings
├── components/
│   ├── ui/                   # Base UI components
│   ├── layout/               # Navbar
│   ├── charts/               # ZodiacWheel, BirthChartWheel
│   └── shared/               # StarField
├── lib/
│   ├── utils.ts              # cn() utility
│   └── mock-data.ts          # All mock data
├── types/index.ts            # TypeScript types
└── ai-logs/example-log.md   # Example AI interaction
```

## 🚢 Deploy to Vercel

```bash
vercel deploy
```

Or connect your GitHub repo to Vercel for automatic deployments.

## 🎨 Design System

### Colors
- **Void:** `#020010` — deepest background
- **Cosmic Purple:** `#6030ff` — primary accent
- **Nebula Cyan:** `#00e5ff` — secondary accent  
- **Nebula Pink:** `#ff4fa8` — tertiary accent
- **Gold:** `#ffd700` — lucky/premium elements

### Typography
- **Display:** Cormorant Garamond (headings, zodiac names)
- **Body:** DM Sans (UI text, descriptions)
- **Mono:** JetBrains Mono (data, codes)

### Key CSS Classes
- `.glass` — frosted glass card effect
- `.glass-strong` — stronger frosted glass
- `.gradient-text` — purple→pink→cyan gradient text
- `.cosmic-bg` — multi-radial cosmic background
- `.card-hover` — hover lift + glow effect
- `.glow-text` — text with purple glow shadow

## 🔮 Mock Data

All data lives in `lib/mock-data.ts`:
- 12 zodiac signs with traits, colors, and metadata
- Full daily horoscopes for all signs (4 categories each)
- Compatibility data with scores and analysis
- Birth chart planetary positions
- Explore articles and planet reference data

## 📝 Environment Variables

No environment variables required — this project uses mock data only.

For production AI integration, add:
```
OPENAI_API_KEY=your_key
ANTHROPIC_API_KEY=your_key
```

---

*Built with ♌ cosmic energy · Nebula AI © 2024*
