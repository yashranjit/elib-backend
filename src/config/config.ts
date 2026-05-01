import "dotenv/config";

const _config = {
   port: process.env.PORT,
   db_url: process.env.DATABASE_URL,
   env: process.env.NODE_ENV,
};

export const config = Object.freeze(_config);
