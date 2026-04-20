FROM node:20

# Install dependencies first (better caching)
COPY package*.json ./
RUN npm install

# Copy rest of the app
COPY . .

# Expose port
EXPOSE 3000

# Dev command (hot reload)
CMD ["npm", "run", "dev"]