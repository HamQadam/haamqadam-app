# ---------- Base Builder ----------
FROM node:20-alpine AS builder

# Set working directory
WORKDIR /app

# Install dependencies
COPY package.json package-lock.json* ./
RUN npm ci

# Copy the rest of the source code
COPY . .

# Set environment to either staging or production (default to production)
ARG NEXT_PUBLIC_APP_ENV=production
ENV NEXT_PUBLIC_APP_ENV=$NEXT_PUBLIC_APP_ENV

# Build the Next.js app
RUN npm run build:${NEXT_PUBLIC_APP_ENV}

# ---------- Production Image ----------
FROM node:20-alpine AS runner

# Set working directory
WORKDIR /app

# Install production dependencies only
COPY package.json package-lock.json* ./
RUN npm ci --omit=dev

# Copy built app from builder
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/next.config.mjs ./next.config.mjs

# Set environment variables
ENV NODE_ENV=production
ENV NEXT_PUBLIC_APP_ENV=production

# Expose port (Next.js default is 3000)
EXPOSE 3000

# Start the app
CMD ["npm", "start"]
