import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import * as schema from "@shared/schema";

neonConfig.webSocketConstructor = ws;

// Determine which database URL to use based on environment
const getDatabaseUrl = () => {
  const isDevelopment = process.env.NODE_ENV === 'development';
  
  if (isDevelopment) {
    // Use development database URL in development
    const devUrl = process.env.DATABASE_URL_DEV || process.env.DATABASE_URL;
    if (!devUrl) {
      throw new Error(
        "DATABASE_URL_DEV or DATABASE_URL must be set for development environment."
      );
    }
    console.log('[DB] Using development database');
    return devUrl;
  } else {
    // Use production database URL in production
    const prodUrl = process.env.DATABASE_URL_PROD || process.env.DATABASE_URL;
    if (!prodUrl) {
      throw new Error(
        "DATABASE_URL_PROD or DATABASE_URL must be set for production environment."
      );
    }
    console.log('[DB] Using production database');
    return prodUrl;
  }
};

const databaseUrl = getDatabaseUrl();
export const pool = new Pool({ connectionString: databaseUrl });
export const db = drizzle({ client: pool, schema });