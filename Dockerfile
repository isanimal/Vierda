FROM node:22-alpine AS app

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

ENV NODE_ENV=production
ENV PORT=8834

EXPOSE 8834

CMD ["npm", "start"]
