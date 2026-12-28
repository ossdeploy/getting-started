FROM --platform=$BUILDPLATFORM node:24-alpine AS packages
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev

FROM node:24-alpine
WORKDIR /app
COPY --from=packages /app ./
COPY src ./src
USER 1000
EXPOSE 3000
CMD ["node", "src/index.ts"]
