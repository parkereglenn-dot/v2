# RideSafe v2 — Multi-Screen AI Cyclist Safety App

## Screens

| Screen | Route | Description |
|--------|-------|-------------|
| Plan   | `/plan` | Route input form — distance, intersections, weather, wind, emergency contact |
| Alert  | `/alert` | AI risk score, headline, plain-language summary, factor breakdown |
| Contact | `/contact` | Recommendations + emergency contact notification |
| History | `/history` | Log of past rides with risk scores |

## Quick Start

```bash
npm install
cp .env.example .env.local
# Add your ANTHROPIC_API_KEY to .env.local
npm run dev
```

## Deploy to Vercel

```bash
npm install -g vercel
vercel
vercel env add ANTHROPIC_API_KEY
vercel --prod
```
