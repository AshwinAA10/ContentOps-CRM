# ContentOps CRM

A monorepo CRM application built for Content Operations with:
- React + TypeScript + Vite (client)
- NestJS + TypeScript (server)
- PostgreSQL (database)
- Prisma ORM
- Zustand (state management)
- Axios (HTTP client)
- JWT Authentication

## Structure
```
contentops-crm/
├── apps/
│   ├── client/          # React Vite app
│   └── server/          # NestJS API
├── shared/              # Shared TypeScript types
├── prisma/              # Prisma schema and migrations
├── docker-compose.yml   # PostgreSQL service
└── package.json         # Root package (workspaces)
```

## Getting Started

### Prerequisites
- Node.js (v18+)
- pnpm
- Docker (for PostgreSQL and Redis)

### Installation
1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Start PostgreSQL and Redis with Docker:
   ```bash
   docker-compose up -d
   ```

3. Apply Prisma migrations:
   ```bash
   pnpm --filter server prisma migrate dev
   ```

4. Seed the database (optional, for sample data):
   ```bash
   pnpm --filter server prisma db seed
   ```

5. Start the development servers:
   ```bash
   pnpm dev
   ```

   - Client: http://localhost:5173
   - Server: http://localhost:3000

## Environment Variables
See `.env.example` files in each service for required variables.

### Root Environment Variables (`.env.example`)
```env
# PostgreSQL
POSTGRES_USER=contentops
POSTGRES_PASSWORD=contentops123
POSTGRES_DB=contentops
DATABASE_URL=postgresql://contentops:contentops123@localhost:5432/contentops?schema=public

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d

# Encryption (for token storage in integrations)
ENCRYPTION_KEY=your_64_character_hex_key_here

# Base URLs
BASE_URL=http://localhost:3000
FRONTEND_URL=http://localhost:5173

# Redis (for BullMQ)
REDIS_HOST=localhost
REDIS_PORT=6379

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Meta OAuth
META_CLIENT_ID=your_meta_client_id
META_CLIENT_SECRET=your_meta_client_secret

# TikTok OAuth
TIKTOK_CLIENT_KEY=your_tiktok_client_key
TIKTOK_CLIENT_SECRET=your_tiktok_client_secret
```

### Client Environment Variables (`apps/client/.env.example`)
```env
VITE_API_URL=http://localhost:3000/api
```

## Available Scripts

### Root
- `pnpm install` - Install all dependencies
- `pnpm dev` - Start both client and server in development mode
- `pnpm build` - Build both client and server for production
- `pnpm start` - start both client and server in production mode

### Client (apps/client)
- `pnpm dev` - Start the Vite development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview the production build

### Server (apps/server)
- `pnpm dev` - Start the NestJS server in development mode
- `pnpm start` - Start the NestJS server in production mode
- `pnpm build` - Build the NestJS application for production

## License
MIT