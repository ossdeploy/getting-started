# Getting Started with OSS Deploy

A small website for Node.js with a PostgreSQL database, ready to run on [OSS Deploy](https://www.ossdeploy.com).

```bash
docker compose up --build
```

Open http://localhost:3000: the number of visits rises when you reload the page.

How to put it online: https://www.ossdeploy.com/public/become-a-maintainer/build-an-app

| File | What it is |
| ---- | ---------- |
| `src/index.ts` | the website |
| `compose.yaml` | the app with its database, only for your computer |
| `deploy/ossdeploy/ossdeploy.toml` | what the app needs on OSS Deploy |
| `deploy/ossdeploy/chart/` | the Helm chart: how the container runs |
