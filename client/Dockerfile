# client/Dockerfile
# Runs the React (Vite) dev server inside the container.

FROM node:18-alpine

WORKDIR /app

# Install dependencies first (better layer caching)
COPY package*.json ./
RUN npm install

# Copy the rest of the frontend source code
COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev"]
