import { createServer } from 'node:http';
import { setTimeout } from 'node:timers/promises';
import pg from 'pg';

const db = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 5000,
});
db.on('error', console.error);

// The database may start later than the app: try until it answers.
while (true) {
  try {
    await db.query(`
      CREATE TABLE IF NOT EXISTS visits (
        visited_at timestamptz NOT NULL DEFAULT now()
      )`);
    break;
  } catch (error) {
    console.error('Waiting for the database:', error);
    await setTimeout(1000);
  }
}

createServer(async (request, response) => {
  if (request.url === '/api/health') {
    response.end('ok');
    return;
  }
  if (request.url !== '/') {
    response.statusCode = 404;
    response.end('Not found');
    return;
  }
  try {
    await db.query('INSERT INTO visits DEFAULT VALUES');
    const visits = await db.query('SELECT count(*) FROM visits');
    response.setHeader('Content-Type', 'text/html; charset=utf-8');
    response.end(`<!doctype html>
      <h1>My App</h1>
      <p>Visits: ${visits.rows[0].count}</p>`);
  } catch (error) {
    console.error(error);
    response.statusCode = 500;
    response.end('Something went wrong');
  }
}).listen(3000);

// Stop at once when the container is told to.
process.on('SIGTERM', () => process.exit());
