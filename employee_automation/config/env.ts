import dotenv from 'dotenv';

dotenv.config({ quiet: true });

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. Copy .env.example to .env and fill it in, ` +
        'or set it in your shell / CI secrets.',
    );
  }
  return value;
}

/** Runtime configuration, read from environment variables (see .env.example). */
export const env = {
  get baseURL(): string {
    return process.env.BASE_URL || 'https://eaapp.somee.com';
  },
  get adminUsername(): string {
    return required('ADMIN_USERNAME');
  },
  get adminPassword(): string {
    return required('ADMIN_PASSWORD');
  },
};
