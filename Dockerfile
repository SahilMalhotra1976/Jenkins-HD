# Step 1: Build React app
FROM node:20-alpine AS build

WORKDIR /app
# copy package.json and package-lock.json from the app subfolder
COPY app/package*.json ./
RUN npm install
# copy all app files
COPY app/ ./
RUN npm run build

# Step 2: Serve with Nginx
FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
