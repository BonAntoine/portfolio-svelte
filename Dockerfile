FROM node:20-alpine

WORKDIR /app

# Clone du repo
RUN apk add --no-cache git
RUN git clone https://github.com/BonAntoine/portfolio-svelte.git .

# Install deps
RUN npm install

# Build
RUN npm run build

# Expose port
EXPOSE 3000

# Lance le serveur preview
CMD ["node", "build"]