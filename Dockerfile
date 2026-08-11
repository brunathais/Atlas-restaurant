FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
COPY client/package*.json client/
COPY server/package*.json server/
RUN npm install && npm --prefix client install && npm --prefix server install
COPY . .
RUN npm run build
CMD ["npm","--prefix","server","run","start"]
