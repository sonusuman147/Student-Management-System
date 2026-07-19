# server/Dockerfile
# Simple Node.js image for the Express backend

FROM node:18-alpine

WORKDIR /app

# Install dependencies first (better layer caching)
COPY package*.json ./
RUN npm install

# Copy the rest of the backend source code
COPY . .

EXPOSE 5000

CMD ["node", "server.js"]
