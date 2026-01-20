# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Production stage
FROM node:20-alpine

WORKDIR /app

# Create logs directory
RUN mkdir -p logs && chown -R node:node logs

# Copy artifacts from builder
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app .

# Make sure .env is not copied if adhering strictly to best practices, 
# but for this specific instruction, we copy everything from builder which includes source.
# Ideally .env should be injected at runtime.

EXPOSE 3000

# Healthcheck
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/api/demo || exit 1

# User
USER node

CMD ["npm", "start"]
