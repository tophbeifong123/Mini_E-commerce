FROM node:18-alpine AS development
WORKDIR /app

# Install dependencies for development
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && corepack prepare pnpm@latest --activate && pnpm install --frozen-lockfile --prefer-offline

# Copy source code (will be overridden by volume mount in compose)
COPY . ./

EXPOSE 3000
CMD ["pnpm", "start:dev"]

FROM node:18-alpine AS builder
WORKDIR /app

# Use pnpm (Corepack) to install deps using pnpm-lock.yaml
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && corepack prepare pnpm@latest --activate && pnpm install --frozen-lockfile --prefer-offline

# Copy sources and build
COPY . ./
RUN pnpm run build

FROM node:18-alpine
WORKDIR /app
ENV NODE_ENV=production

# Use pnpm to install production deps in final image
RUN corepack enable && corepack prepare pnpm@latest --activate
COPY package.json pnpm-lock.yaml ./
COPY --from=builder /app/dist ./dist
RUN pnpm install --prod --frozen-lockfile --prefer-offline

EXPOSE 3000
CMD ["node", "dist/main"]
