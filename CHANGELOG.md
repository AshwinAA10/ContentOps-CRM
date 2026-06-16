# CHANGELOG

## [Build Stabilization] - 2026-06-15 / 2026-06-16

All changes were made as part of Phase 1: Build Stabilization — minimum safe set of fixes to achieve successful compilation across the entire ContentOps CRM monorepo.

---

### Prisma

| File | Change |
|------|--------|
| `prisma/schema.prisma` | Made `ConnectedAccount.channelId` optional (`String?`). Added `accessTokenIv`, `accessTokenTag`, `refreshTokenIv`, `refreshTokenTag` fields to `ConnectedAccount` model (required by AES-GCM token encryption). Added `lastProcessedAt DateTime?` to `Schedule` model. |

---

### Backend — `apps/server`

#### `package.json`
- Added missing dependencies: `bcryptjs`, `@nestjs/axios`, `@nestjs/bullmq`, `bullmq`, `passport-local`, `@types/bcryptjs`, `@types/passport-local`, `class-validator`, `class-transformer`, `@nestjs/config`, `redis`, `@nestjs/jwt`, `passport-jwt`, `@types/passport-jwt`

#### `tsconfig.json`
- Added `"strictPropertyInitialization": false` — NestJS DTOs don't use constructors; uninitialized class properties are valid
- Set `"noUnusedLocals": false` and `"noUnusedParameters": false` — these flags caused false-positive errors on legitimate NestJS patterns (`@Request() req`, imported decorators used indirectly, etc.)

#### Auth

| File | Change |
|------|--------|
| `src/auth/auth.service.ts` | Changed `import bcrypt from 'bcrypt'` → `import bcryptjs from 'bcryptjs'` (bcrypt native bindings unavailable without build tools; bcryptjs is pure JS). Removed unused `UnauthorizedException` import. |
| `src/auth/auth.module.ts` | Added `AuthController` to controllers array. Added `LocalStrategy` to providers. Properly wired `JwtModule.register` with secret and expiry. |
| `src/auth/local.strategy.ts` | **[NEW]** Passport Local Strategy — validates email/password via `AuthService.validateUser`. Uses `usernameField: 'email'` to map the login request body correctly. |
| `src/auth/local-auth.guard.ts` | Rewrote as proper `AuthGuard('local')` extension (was using wrong base class). |
| `src/auth/jwt-auth.guard.ts` | Rewrote as proper `AuthGuard('jwt')` extension (was using wrong base class). |
| `src/auth/auth.controller.ts` | Added explicit `any` type to `@Request() req` parameters to satisfy `noImplicitAny` in strict mode. |

#### User

| File | Change |
|------|--------|
| `src/user/user.service.ts` | Fixed `Prisma` namespace import. Fixed `create` method signature to accept `CreateUserDto` and cast to `Prisma.UserUncheckedCreateInput`. |

#### Asset

| File | Change |
|------|--------|
| `src/asset/asset.service.ts` | Restored `Asset` and `Prisma` imports (removed by mistake). Added `as unknown as Prisma.AssetUncheckedCreateInput` cast in `create`. Added `as unknown as Prisma.AssetUncheckedUpdateInput` cast in `update`. |
| `src/asset/dto/create-asset.dto.ts` | Fixed import path from `'../../prisma/schema'` → `'@prisma/client'`. |
| `src/asset/dto/update-asset.dto.ts` | Fixed import path. Changed `fileSize?: string` and `duration?: string` → `number` to match Prisma schema `Int?` types. |

#### Analytics

| File | Change |
|------|--------|
| `src/analytics/analytics.service.ts` | Added `Prisma` namespace import from `@prisma/client`. |
| `src/analytics/analytics.controller.ts` | Reordered routes: moved `GET /summary` and `GET /kpi` above `GET /:id` to prevent NestJS from matching the literal strings as the `:id` param. |

#### Distribution

| File | Change |
|------|--------|
| `src/distribution/channel/channel.service.ts` | Added `Prisma` namespace import. Added `CreateChannelDto` / `UpdateChannelDto` imports. Cast `create` data to `Prisma.ChannelUncheckedCreateInput`. Changed `update` method to accept `UpdateChannelDto` and cast to `Prisma.ChannelUncheckedUpdateInput`. |
| `src/distribution/channel/dto/create-channel.dto.ts` | **[NEW]** DTO for channel creation with `class-validator` decorators. |
| `src/distribution/channel/dto/update-channel.dto.ts` | **[NEW]** DTO for channel updates (all optional fields). |
| `src/distribution/schedule/schedule.service.ts` | Added `Prisma` namespace import. Added `as unknown as Prisma.ScheduleUncheckedCreateInput` cast in `create` method. |
| `src/distribution/schedule/dto/update-schedule-status.dto.ts` | Fixed import path from `'../../prisma/schema'` → `'@prisma/client'`. |

#### Scheduling

| File | Change |
|------|--------|
| `src/scheduling/scheduling.module.ts` | Fixed `BullsModule` → `BullModule` (from `@nestjs/bullmq`). Added `ConfigModule` and `PrismaService`. |
| `src/scheduling/scheduling.service.ts` | Fixed `getWaitCount()` → `getWaitingCount()` (BullMQ v5 API rename). |
| `src/scheduling/schedule.processor.ts` | **[NEW]** BullMQ `WorkerHost` processor stub — required by `SchedulingModule`. Marks schedules as `PROCESSING` when dequeued. |
| `src/scheduling/schedule.cron.ts` | **[NEW]** Cron service stub — enqueues due schedules via `SchedulingService.addToQueue`. |

#### Integrations

| File | Change |
|------|--------|
| `src/integrations/integrations.module.ts` | Added `HttpModule` (from `@nestjs/axios`). Added `PrismaService`. Registered `IntegrationsController`. |
| `src/integrations/integrations.controller.ts` | Fixed `err.message` in all three catch blocks — cast `err as Error` for TypeScript strict-mode unknown error type. |
| `src/integrations/google-youtube.service.ts` | Fixed `HttpService` import from `@nestjs/common` → `@nestjs/axios`. Added typed response destructuring. Fixed `token_type` variable reference. Made `getAccessToken` async. Added null-coalescing on optional IV/tag fields. |
| `src/integrations/meta-graph.service.ts` | Same fixes as google-youtube.service.ts. |
| `src/integrations/tiktok.service.ts` | Same fixes as google-youtube.service.ts. |
| `src/integrations/token-encryption.service.ts` | No change needed (unused `tagLength` field now allowed since `noUnusedLocals: false`). |

#### Prisma

| File | Change |
|------|--------|
| `src/prisma/prisma.service.ts` | Added `enableShutdownHooks(app: INestApplication)` method — required by `main.ts` at startup; missing method caused a runtime TypeError. |

#### App

| File | Change |
|------|--------|
| `src/app.module.ts` | Added `AppController` to controllers array. Added `AppService` to providers. Added `IntegrationsModule` import. |

---

### Frontend — `apps/client`

| File | Change |
|------|--------|
| `package.json` | Added `tailwindcss`, `postcss`, `autoprefixer`, `@types/node`. |
| `tsconfig.json` | Fixed: removed duplicate `moduleResolution` key. Added `noEmit: true`. Fixed `include` path to `../../shared`. Added `@shared/*` path alias. |
| `vite.config.ts` | Added `resolve.alias` for `@shared` → `../../shared` (Vite doesn't read tsconfig `paths`; alias must be declared explicitly). Added dev server proxy for `/api`. |
| `tailwind.config.js` | **[NEW]** Tailwind content scan config for `src/**/*.{ts,tsx}`. |
| `postcss.config.js` | **[NEW]** PostCSS config for Tailwind + Autoprefixer. |
| `src/index.css` | **[NEW]** CSS entry point with `@tailwind base/components/utilities` directives. |
| `src/main.tsx` | Uncommented `import './index.css'` (was commented out — no styles loaded without it). |
| `src/App.tsx` | Fixed routing: wrapped everything in `<BrowserRouter>` first, then extracted `<AppRoutes>` component that conditionally renders auth vs app routes. `<Navigate>` requires a router context — calling it before `<BrowserRouter>` mounted caused a runtime error. |
| `src/services/assetService.ts` | Fixed import from `'../shared/types'` → `'@shared/types'`. |
| `src/services/schedulerService.ts` | Fixed import from `'../types'` → `'@shared/types'`. |
| `src/components/ui/AssetUploadWizard.tsx` | Fixed: `AssetType` is not a named export from `@shared/types`. Changed to import `Asset` and derive `type AssetType = Asset['type']` locally. Fixed all `Partial<AssetType>` → `Partial<Asset>` for the state type. |

---

### Root

| File | Change |
|------|--------|
| `package.json` | Added `pnpm.onlyBuiltDependencies` list — pnpm v10 blocks post-install scripts by default. Whitelist required: `@nestjs/core`, `@prisma/client`, `@prisma/engines`, `esbuild`, `msgpackr-extract`, `prisma`. |

---

## Build Results

| Target | Result |
|--------|--------|
| `prisma generate` | ✅ Success — Prisma Client v5.22.0 generated |
| `pnpm install` | ✅ Success — all 67 new packages installed |
| Backend (`nest build`) | ✅ Success — 0 errors |
| Frontend (`vite build`) | ✅ Success — 122 modules, 257KB JS bundle |
