# Build stage
FROM node:24-slim AS builder

RUN corepack enable

WORKDIR /app

# Copy dependency files
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./
COPY apps/server/package.json ./apps/server/
COPY packages/ ./packages/

# Install dependencies for the server and the workspace packages it uses
RUN pnpm install --frozen-lockfile --filter "server..."

# Copy source code and build
COPY apps/server/ ./apps/server/
RUN pnpm --filter server build

# Production stage
FROM node:24-slim

WORKDIR /app

# Copy built files from builder (node_modules keeps pnpm's symlink layout)
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/server ./apps/server
COPY --from=builder /app/packages ./packages

# Set environment variables (PORT provided by Render at runtime)
ENV NODE_ENV=production \
    LOG_LEVEL=info

# Expose port
EXPOSE 3000
# Start API
WORKDIR /app/apps/server
CMD ["node", "dist/index.js"]
