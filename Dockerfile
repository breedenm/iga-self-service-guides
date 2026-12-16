# Builds the guide and serves it with nginx.
FROM node:22-alpine AS build
WORKDIR /guide
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /guide/build /usr/share/nginx/html
EXPOSE 8080
