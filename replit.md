# ModernMan.ai - Men's Mental Wellness Platform

## Overview

ModernMan.ai is a full-stack web application focused on men's mental wellness, providing tools for tracking progress, building resilience, and connecting with authentic self-development. The application features a modern React frontend with Express.js backend, utilizing PostgreSQL for data persistence and comprehensive authentication.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side navigation
- **State Management**: TanStack React Query for server state management
- **UI Framework**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design system
- **Build Tool**: Vite for development and production builds

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Authentication**: Passport.js with local strategy and session-based auth
- **Session Storage**: PostgreSQL sessions using connect-pg-simple
- **API Design**: RESTful endpoints with JSON responses
- **Security**: CORS, session management, and password hashing with scrypt

### Database Architecture
- **Database**: PostgreSQL with environment-specific configurations
- **Development**: Uses `DATABASE_URL` for local development database
- **Production**: Uses `DATABASE_URL_PROD` for deployed application (Supabase)
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations
- **Connection**: Neon serverless with WebSocket support for development, Supabase pooler for production
- **Session Storage**: PostgreSQL sessions using connect-pg-simple

## Key Components

### Authentication System
- **Password Security**: Scrypt-based hashing with salt
- **Session Management**: Server-side sessions stored in PostgreSQL
- **User Registration**: Email-based with first/last name collection
- **Protected Routes**: Client-side route protection with loading states

### Frontend Components
- **Design System**: Custom color palette with forest and sage themes
- **Responsive Design**: Mobile-first approach with glass morphism effects
- **Form Handling**: React Hook Form with Zod validation
- **UI Components**: Comprehensive component library from shadcn/ui

### Backend Services
- **User Storage**: Abstracted storage interface for user operations
- **Email Webhooks**: Integration endpoint for email capture workflows
- **Request Logging**: Comprehensive API request/response logging
- **Error Handling**: Centralized error handling middleware

## Data Flow

### User Authentication Flow
1. User registration/login through frontend forms
2. Credentials validated against PostgreSQL user store
3. Successful authentication creates server-side session
4. Frontend receives user data and updates application state
5. Protected routes accessible based on authentication status

### Data Persistence
- User profiles stored in PostgreSQL users table
- Sessions managed through connect-pg-simple store
- Form validation handled client-side with server-side verification
- Type safety maintained through shared schema definitions

## External Dependencies

### Core Technologies
- **@neondatabase/serverless**: PostgreSQL connection for serverless environments
- **drizzle-orm**: Type-safe ORM with PostgreSQL dialect
- **@tanstack/react-query**: Server state management and caching
- **@radix-ui/***: Unstyled, accessible UI primitives
- **react-hook-form**: Form state management with validation

### Development Tools
- **TypeScript**: Type safety across frontend and backend
- **Tailwind CSS**: Utility-first CSS framework
- **Vite**: Fast build tool with hot module replacement
- **ESBuild**: Production bundling for server code

### Authentication & Security
- **passport**: Authentication middleware
- **express-session**: Session management
- **connect-pg-simple**: PostgreSQL session store
- **zod**: Runtime type validation

## Deployment Strategy

### Build Process
- **Frontend**: Vite builds optimized React bundle to `dist/public`
- **Backend**: ESBuild compiles TypeScript server to `dist/index.js`
- **Database**: Drizzle migrations manage schema changes

### Environment Configuration
- **Database**: Requires `DATABASE_URL` for PostgreSQL connection
- **Sessions**: Requires `SESSION_SECRET` for secure session management
- **Development**: Uses tsx for TypeScript execution
- **Production**: Node.js serves compiled JavaScript

### Development Workflow
- **Local Development**: Concurrent frontend (Vite) and backend (tsx) servers
- **Database Management**: Drizzle Kit for schema migrations
- **Type Checking**: Shared TypeScript configuration across client/server
- **Hot Reloading**: Vite HMR for frontend, tsx watch for backend changes

The application follows a monorepo structure with clear separation between client, server, and shared code, enabling efficient development and deployment while maintaining type safety throughout the stack.