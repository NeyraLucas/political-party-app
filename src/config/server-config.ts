export const SERVER_CONFIG = {
    port: Number(process.env.PORT) || 3000,
    defaultPort: 3200,
    host: process.env.HOST || 'localhost',
    cors: {
        origin: process.env.FRONTEND_URL || 'http://localhost:4200',
        credentials: true
    }
} as const;