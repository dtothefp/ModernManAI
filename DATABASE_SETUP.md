# Database Setup Guide for ModernMan.ai

## Overview

ModernMan.ai uses separate databases for development and production environments to ensure data isolation and security.

## Database Configuration

The application automatically selects the appropriate database based on the `NODE_ENV` environment variable:

- **Development** (`NODE_ENV=development`): Uses `DATABASE_URL_DEV`
- **Production** (`NODE_ENV=production`): Uses `DATABASE_URL_PROD`
- **Fallback**: Uses `DATABASE_URL` if specific environment URL is not set

## Environment Variables

### Development Environment
```bash
DATABASE_URL_DEV=postgresql://user:password@dev-host:5432/modernman_dev
NODE_ENV=development
```

### Production Environment
```bash
DATABASE_URL_PROD=postgresql://user:password@prod-host:5432/modernman_prod
NODE_ENV=production
```

## Setup Instructions

### 1. Development Database Setup

1. **In Replit (Current)**:
   - Your existing PostgreSQL database is already set up
   - The current `DATABASE_URL` can serve as your development database
   - Optionally, set `DATABASE_URL_DEV` to the same value for clarity

2. **Local Development** (if running outside Replit):
   - Install PostgreSQL locally or use a service like Neon
   - Create a development database
   - Set `DATABASE_URL_DEV` in your `.env` file

### 2. Production Database Setup

1. **Choose a Production Database Provider**:
   - **Neon** (Recommended for PostgreSQL): https://neon.tech
   - **Supabase**: https://supabase.com
   - **Railway**: https://railway.app
   - **Render**: https://render.com

2. **Create Production Database**:
   - Sign up for your chosen provider
   - Create a new PostgreSQL database
   - Copy the connection string

3. **Set Environment Variables**:
   - In your deployment platform (Replit Deployments, Vercel, etc.)
   - Set `DATABASE_URL_PROD` to your production database URL
   - Set `NODE_ENV=production`

## Database Migration

### Development
```bash
# Ensure NODE_ENV=development
npm run db:push
```

### Production
```bash
# Set NODE_ENV=production
NODE_ENV=production npm run db:push
```

## Database Management Script

Run the database setup helper:
```bash
node scripts/setup-databases.js
```

This script will:
- Show your current database configuration
- Provide setup instructions
- Help troubleshoot database connections

## Security Best Practices

1. **Never commit database URLs** to version control
2. **Use strong passwords** for production databases
3. **Enable SSL/TLS** for production connections
4. **Restrict database access** by IP when possible
5. **Regular backups** of production data
6. **Monitor database performance** and security

## Database Schema

The application uses Drizzle ORM with the following tables:
- `users` - User authentication and profile information
- `session` - Session storage (created automatically by connect-pg-simple)

## Troubleshooting

### Common Issues

1. **Database Connection Failed**:
   - Check if the database URL is correct
   - Ensure the database server is running
   - Verify network connectivity

2. **Migration Errors**:
   - Ensure the database exists
   - Check if you have proper permissions
   - Run `npm run db:push` to sync schema

3. **Environment Variable Issues**:
   - Use `node scripts/setup-databases.js` to check configuration
   - Ensure environment variables are set in the correct environment

### Getting Help

If you encounter issues:
1. Run the database setup script for diagnostics
2. Check the application logs for detailed error messages
3. Verify your database provider's documentation
4. Ensure all environment variables are correctly set

## Example Configuration

### Development (.env)
```bash
NODE_ENV=development
DATABASE_URL_DEV=postgresql://postgres:password@localhost:5432/modernman_dev
DATABASE_URL=postgresql://postgres:password@localhost:5432/modernman_dev
```

### Production (Deployment Environment)
```bash
NODE_ENV=production
DATABASE_URL_PROD=postgresql://user:pass@prod-host.neon.tech:5432/modernman_prod
```