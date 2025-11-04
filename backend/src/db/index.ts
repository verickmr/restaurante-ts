import { Pool } from "pg";

const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL || "postgres://challenge:challenge@localhost:5432/challenge_db",
});

export default {
  query: (text: string, params?: any[]) => pool.query(text, params),
};
