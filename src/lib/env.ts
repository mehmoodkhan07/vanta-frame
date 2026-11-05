import { z } from 'zod';

const envSchema = z.object({
  MONGODB_URI: z.string().default('mongodb://127.0.0.1:27017/vantaframe'),
  BETTER_AUTH_SECRET: z.string().min(16).default('vantaframe_secure_secret_key_at_least_32_chars_long_production_2026'),
  BETTER_AUTH_URL: z.string().url().default('http://localhost:3000'),
  NEXT_PUBLIC_SITE_URL: z.string().url().default('http://localhost:3000'),
  CLOUDINARY_CLOUD_NAME: z.string().default('vantaframe-demo'),
  CLOUDINARY_API_KEY: z.string().default('123456789012345'),
  CLOUDINARY_API_SECRET: z.string().default('abcdefghijklmnopqrstuvwxyz12345'),
  NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME: z.string().default('vantaframe-demo'),
  EMAIL_PROVIDER_API_KEY: z.string().optional(),
  EMAIL_FROM: z.string().email().default('hello@vantaframe.studio'),
  INTERNAL_NOTIFICATION_EMAIL: z.string().email().default('leads@vantaframe.studio'),
  INITIAL_ADMIN_EMAIL: z.string().min(3),
  INITIAL_ADMIN_PASSWORD: z.string().min(4),
  INITIAL_ADMIN_NAME: z.string().default('VantaFrame Studio Director'),
});

export const env = envSchema.parse({
  MONGODB_URI: process.env.MONGODB_URI,
  BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
  BETTER_AUTH_URL: process.env.BETTER_AUTH_URL,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME,
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY,
  CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET,
  NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  EMAIL_PROVIDER_API_KEY: process.env.EMAIL_PROVIDER_API_KEY,
  EMAIL_FROM: process.env.EMAIL_FROM,
  INTERNAL_NOTIFICATION_EMAIL: process.env.INTERNAL_NOTIFICATION_EMAIL,
  INITIAL_ADMIN_EMAIL: process.env.INITIAL_ADMIN_EMAIL,
  INITIAL_ADMIN_PASSWORD: process.env.INITIAL_ADMIN_PASSWORD,
  INITIAL_ADMIN_NAME: process.env.INITIAL_ADMIN_NAME,
});
