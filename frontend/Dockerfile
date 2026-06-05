FROM node:26-alpine

# Set working directory
WORKDIR /app

# Install corepack
RUN npm install -g corepack@latest

# Install pnpm
RUN corepack enable pnpm

# Copy files to the container
COPY . ./

# Install dependencies
RUN pnpm install

CMD pnpm run start:docker