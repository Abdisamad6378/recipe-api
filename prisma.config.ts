import { defineConfig } from 'prisma/config';
import 'dotenv/config'; // Load environment variables from .env

export default defineConfig({
  datasource: {
    url: process.env.DATABASE_URL!,
  },
  migrations: {
    seed: 'node prisma/seed.js',
  },
});