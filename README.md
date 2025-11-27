# Capvero Frontend

Frontend-Anwendung für die Capvero SaaS-Plattform – eine moderne Lösung für Unternehmensbewertungen und Unternehmensnachfolgen.

## Tech-Stack

- **Framework:** Next.js 14+ (App Router)
- **Sprache:** TypeScript
- **UI-Komponenten:** Shadcn/UI
- **State Management:** Zustand & React Query
- **Styling:** Tailwind CSS
- **Formulare:** React Hook Form + Zod
- **Testing:** Jest, React Testing Library, Cypress

## Projektstruktur

```
capvero-frontend/
├── .github/                    # CI/CD Workflows
├── .vscode/                    # VSCode-Einstellungen
├── public/                     # Statische Assets (Bilder, Fonts)
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/             # Routen für Authentifizierung
│   │   ├── (dashboard)/        # Geschützte Dashboard-Routen
│   │   ├── api/                # API-Routen (z.B. für Auth)
│   │   └── layout.tsx
│   ├── components/             # Wiederverwendbare UI-Komponenten
│   ├── lib/                    # Hilfsfunktionen, API-Client
│   ├── hooks/                  # Custom React Hooks
│   ├── styles/                 # Globale Styles
│   └── types/                  # TypeScript-Typdefinitionen
├── .env.development
├── .env.production
├── next.config.js
└── package.json
```

## Erste Schritte

### Voraussetzungen

- Node.js 18+ und pnpm installiert

### Installation

```bash
pnpm install
```

### Entwicklung

```bash
pnpm dev
```

Die Anwendung läuft unter [http://localhost:3000](http://localhost:3000).

### Build

```bash
pnpm build
pnpm start
```

## Umgebungsvariablen

Erstellen Sie `.env.local` für die lokale Entwicklung:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Deployment

Das Frontend wird über GitHub Actions automatisch auf Google Cloud Run deployed:

- **DEV:** Automatisch bei Push auf `develop`
- **STAGE:** Automatisch bei Push auf `stage`
- **PROD:** Automatisch bei Push auf `main`

## Lizenz

Proprietary - Capvero © 2025
