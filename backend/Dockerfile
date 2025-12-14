# /backend/Dockerfile
FROM node:18

# Install Redis
RUN apt-get update && apt-get install -y redis-server

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

# Expose ports for Node API
EXPOSE 5000

# Start Redis in background, then start Node
CMD redis-server --daemonize yes && npm start