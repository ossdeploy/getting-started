FROM --platform=$BUILDPLATFORM node:24-alpine AS packages
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev

# Node.js only. No npm or shell: your app does not need them, and they bring vulnerabilities.
FROM gcr.io/distroless/nodejs24-debian13
WORKDIR /app
COPY --from=packages /app ./
COPY src ./src
USER 1000
EXPOSE 3000
CMD ["src/index.ts"]
