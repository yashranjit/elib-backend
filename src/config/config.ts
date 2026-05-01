import "dotenv/config";

const _config = {
  port: process.env.PORT,
  db_url: process.env.DATABASE_URL,
};

export const config = Object.freeze(_config);
