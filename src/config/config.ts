import "dotenv/config";

const _config = {
   port: process.env.PORT,
   db_url: process.env.DATABASE_URL,
   env: process.env.NODE_ENV,
   jwtSecret: process.env.JWT_SECRET,
   cloudinaryCloud: process.env.CLOUDINARY_CLOUD,
   cloudinaryApiKey: process.env.CLOUDINARY_API_KEY,
   cloudinarySecret: process.env.CLOUDINARY_SECRET,
   cloudinary_apiEnvVar: process.env.CLOUDINARY_API_ENV_VAR,
};

export const config = Object.freeze(_config);
