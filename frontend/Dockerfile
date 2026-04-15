FROM node:20-alpine

# Set working directory
WORKDIR /app

# Install pnpm and Angular CLI globally
RUN npm install -g pnpm @angular/cli

# Copy configuration files first to cache dependencies
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install

# We rely on docker-compose volume mapping for the source code to enable hot reloading.
# Still, we copy existing files to ensure it can run standalone if needed.
COPY . .

# Expose port 4200 for Angular dev server
EXPOSE 4200

# Run the angular app on all network interfaces with polling so bind mounts reload reliably on Windows.
# We run pnpm install here because the bind mount hides the image's node_modules.
CMD ["sh", "-c", "pnpm install && pnpm run start:docker"]
