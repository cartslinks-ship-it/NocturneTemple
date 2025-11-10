# Nocturne Temple

## Overview

Nocturne Temple is a membership-based creative community platform with a mystical, occult-inspired aesthetic. The platform enables creators to share exclusive content (posts, videos, writings) with members who join their "sacred circles" through paid memberships or one-time post unlocks. The application features a dark, atmospheric design themed around mysticism, ritual, and hidden knowledge, creating the feeling of joining a private inner circle or secret society.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18+ with TypeScript for type safety and modern development
- Vite as the build tool and development server for fast HMR and optimized builds
- Wouter for lightweight client-side routing instead of React Router

**UI Component Library**
- Shadcn/ui components built on Radix UI primitives for accessible, unstyled components
- Tailwind CSS for utility-first styling with custom design tokens
- Class Variance Authority (CVA) for component variant management
- Custom design system implementing occult/mystical aesthetic with specific color palette:
  - Primary: #7A0026 (Maroon)
  - Deep Shadow: #4B0018
  - Crimson Accent: #B3123F
  - Soft Rose: #E8C6CF
  - Near-black background: #0B0A0A
- Dark/Light theme toggle with ThemeProvider context
- Custom fonts: Cinzel/Cormorant Garamond (ceremonial serif) and Inter/Outfit (modern sans-serif) via Google Fonts

**State Management**
- TanStack Query (React Query) for server state management, caching, and data fetching
- Local React state and context for UI state (theme, modals, etc.)
- Custom hooks pattern for reusable logic (useAuth, useToast, useIsMobile)

**Form Handling**
- React Hook Form for performant form state management
- Zod for schema validation with @hookform/resolvers integration
- Type-safe form validation matching backend schema definitions

**Key Pages & Routes**
- Landing page for unauthenticated users
- Home/Feed for authenticated users showing posts from joined creators
- Creators discovery page with grid layout
- Individual creator profiles with posts and membership options
- Dashboard for creators to manage posts and view stats
- Post creation/editing interface with media upload
- Post detail pages with access control

### Backend Architecture

**Server Framework**
- Express.js on Node.js for HTTP server and API routes
- TypeScript for type safety across frontend and backend
- Session-based authentication with express-session

**API Design Pattern**
- RESTful API endpoints under `/api/*` namespace
- Separation of routes (`routes.ts`) and storage logic (`storage.ts`)
- Request/response validation using Zod schemas
- Centralized error handling and logging middleware
- Multer for multipart/form-data file uploads (in-memory storage for MVP)

**Database Layer**
- PostgreSQL as the primary database (via Neon serverless)
- Drizzle ORM for type-safe database queries and schema management
- Schema-first approach with shared TypeScript types between frontend and backend
- Database migrations managed through Drizzle Kit

**Data Models**
- Users: Core user accounts with creator profile fields (ritualName, bio, symbolImageUrl, membershipPrice)
- Posts: Creator content with visibility controls (isPublic), media URLs, and optional unlock pricing
- Memberships: Active subscriptions between users and creators with start/end dates
- PostUnlocks: One-time purchases for individual locked posts
- Transactions: Financial records for memberships and unlocks
- Sessions: Server-side session storage for authentication

**Storage Interface Pattern**
- Abstract IStorage interface defining all data operations
- DatabaseStorage implementation using Drizzle ORM
- Clean separation between business logic and data access
- Methods for CRUD operations, access control checks, and aggregated queries (stats, feeds)

### Authentication System

**Replit Auth Integration**
- OpenID Connect (OIDC) flow using Replit's authentication service
- Passport.js strategy for session management
- PostgreSQL session store (connect-pg-simple) for persistence
- User session includes claims, access_token, and refresh_token
- Automatic user creation/update on first login (upsert pattern)
- `isAuthenticated` middleware for protecting routes
- Frontend useAuth hook for accessing current user state

**Authorization Patterns**
- Role-based access: Users vs Creators (isCreator flag)
- Content access control based on:
  - Post visibility (public vs members-only)
  - Active memberships
  - Individual post unlocks
- Helper functions for checking access permissions before serving content

### File Upload Strategy

**Current Implementation (MVP)**
- In-memory file storage using Multer
- Base64 encoding or temporary buffer storage
- 100MB file size limit

**Production Considerations**
- File uploads would be migrated to cloud storage (S3, Cloudflare R2)
- URLs stored in database instead of binary data
- Signed URLs for secure content delivery
- CDN integration for media delivery

### Development Workflow

**Build & Development**
- Separate dev and production modes via NODE_ENV
- Dev mode: Vite dev server with HMR, Replit-specific plugins (cartographer, dev banner)
- Production build: Vite builds client assets, esbuild bundles server code
- Path aliases configured for clean imports (@/, @shared/, @assets/)

**Type Safety**
- Shared schema definitions between client and server
- Zod schemas generate TypeScript types and runtime validators
- Drizzle schema generates database types
- End-to-end type safety from database to UI components

## External Dependencies

### Core Infrastructure
- **Neon Database**: Serverless PostgreSQL database with WebSocket support for real-time connections
- **Replit Authentication**: OIDC provider for user authentication and session management

### File Storage
- **Current**: In-memory via Multer (MVP)
- **Future**: Cloud storage service (AWS S3, Cloudflare R2, etc.)

### Third-Party Services
- **Google Fonts**: Cinzel, Cormorant Garamond, Inter, Outfit font families
- **OpenID Connect**: Authentication protocol via Replit's OIDC endpoint

### Key NPM Packages
- **Database**: drizzle-orm, @neondatabase/serverless, ws (WebSocket), connect-pg-simple
- **Authentication**: passport, openid-client, express-session
- **Backend**: express, multer, memoizee, zod-validation-error
- **Frontend**: react, react-dom, @tanstack/react-query, react-hook-form, wouter
- **UI**: @radix-ui/* components, tailwindcss, class-variance-authority, lucide-react
- **Build Tools**: vite, typescript, esbuild, tsx (for dev server)
- **Validation**: zod, @hookform/resolvers, drizzle-zod

### Environment Variables Required
- `DATABASE_URL`: PostgreSQL connection string for Neon database
- `SESSION_SECRET`: Secret key for session encryption
- `ISSUER_URL`: Replit OIDC issuer URL (defaults to https://replit.com/oidc)
- `REPL_ID`: Replit application identifier for OIDC client configuration