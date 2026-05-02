import "dotenv/config";

const _config = {
   port: process.env.PORT,
   db_url: process.env.DATABASE_URL,
   env: process.env.NODE_ENV,
   jwtSecret: process.env.JWT_SECRET,
};

export const config = Object.freeze(_config);
