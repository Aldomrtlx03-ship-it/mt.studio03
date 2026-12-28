// Crea o actualiza las tablas al publicar en Vercel (en Netlify es automático).
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import pg from "pg";

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!url) {
  console.error(
    "\nFALTA LA BASE DE DATOS: en Vercel abre Storage, conecta la base Neon a este proyecto y vuelve a publicar.\n",
  );
  process.exit(1);
}
const client = new pg.Client({ connectionString: url });
await client.connect();
try {
  // Evita que dos publicaciones simultáneas creen las tablas a la vez.
  await client.query("select pg_advisory_lock(72031)");
  await migrate(drizzle({ client }), { migrationsFolder: "netlify/database/migrations" });
  console.log("Base de datos lista.");
} finally {
  await client.end();
}
