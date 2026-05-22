# Use official Node.js image
FROM node:18-alpine

# Set working directory inside the container
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the application code
COPY src ./src

# Expose the port the web app runs on
EXPOSE 3000

# Start the Node.js server
CMD ["npm", "start"]