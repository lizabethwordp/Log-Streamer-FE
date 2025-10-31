# ---- Build stage ----
FROM node:22.12-slim AS build

WORKDIR /app

# Copy package.json and lock file first (better cache usage)
COPY package*.json ./

# Install dependencies
# RUN npm install
RUN npm install --legacy-peer-deps

# Copy source code
COPY . .

# Build app
RUN npm run build


# ---- Production stage ----
FROM nginx:1.27-alpine

# Copy built app to nginx's web root
COPY --from=build /app/dist /usr/share/nginx/html

# Remove default nginx config
RUN rm /etc/nginx/conf.d/default.conf

# Copy your custom config
COPY nginx/nginx.conf /etc/nginx/conf.d

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

