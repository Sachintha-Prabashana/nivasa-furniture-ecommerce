import { z } from 'zod';

const envSchema = z.object({
  VITE_APP_NAME: z.string().min(1, 'App name is required'),
});

// Since Vite injects environment variables via `import.meta.env`,
// we validate it here.
const parsedEnv = envSchema.safeParse({
  VITE_APP_NAME: import.meta.env.VITE_APP_NAME,
});

if (!parsedEnv.success) {
  console.error(
    '❌ Invalid environment variables:',
    parsedEnv.error.format()
  );
  throw new Error('Invalid environment variables');
}

export const env = parsedEnv.data;
