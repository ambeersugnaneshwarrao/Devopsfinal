# Build stage
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
# We don't set VITE_API_URL here because it should be accessible to the client at runtime, but in a static build, the env var is baked in.
# For simplicity, we assume the API is accessed on port 5004 on localhost for the client machine.
ENV VITE_API_URL=http://localhost:5004
RUN npm run build

# Serve stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
