export default () => ({
  port: parseInt(process.env.PORT || '3000', 10),
  database: {
    type: 'postgres',
    host: process.env.DATABASE_HOST || 'localhost',
    port: parseInt(process.env.DATABASE_PORT || '5432', 10),
    username: process.env.DATABASE_USERNAME || 'user',
    password: process.env.DATABASE_PASSWORD || 'password',
    database: process.env.DATABASE_NAME || 'mydatabase',
    synchronize: process.env.DATABASE_SYNCHRONIZE === 'true', // Use migrations in production!
    logging: process.env.DATABASE_LOGGING === 'true',
  },
});