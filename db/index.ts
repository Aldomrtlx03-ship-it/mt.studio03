import { drizzle as drizzlePg } from "drizzle-orm/node-postgres";
import { drizzle as drizzleNetlify } from "drizzle-orm/netlify-db";
import * as schema from "./schema";

// En Netlify la conexión es automática. En otros servicios (Vercel con Neon)
// se usa DATABASE_URL.
const url = process.env.NETLIFY_DB_URL ? undefined : process.env.DATABASE_URL;

export const db = url
  ? drizzlePg({ connection: { connectionString: url, max: 3 }, schema })
  : (drizzleNetlify({ schema }) as unknown as ReturnType<typeof drizzlePg<typeof schema>>);
