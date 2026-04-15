FROM oven/bun:latest
WORKDIR /app

# Install dependencies
COPY package.json ./
RUN bun install

# Copy source code
COPY . .

# Expose port
EXPOSE 5000

# Run the server
CMD ["bun", "run", "src/server.ts"]
