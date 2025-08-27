# File Record Management System

## Overview

This is a full-stack file record management application built with React, TypeScript, Express, and local browser storage. The system allows users to create, search, view, edit, and delete file records with fields like file number, section number, subject, name, drawer, shelf, and sequence. It features a modern UI built with shadcn/ui components and Tailwind CSS, providing an intuitive interface for managing physical file storage systems.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **UI Library**: shadcn/ui components with Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite with custom configuration for development and production

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful API structure (routes defined but not implemented)
- **Storage**: In-memory storage implementation with interface for future database integration
- **Development**: Hot module replacement with Vite integration
- **Error Handling**: Centralized error handling middleware

### Data Storage Solutions
- **Primary Storage**: Dexie (IndexedDB wrapper) for client-side persistence
- **Schema Definition**: Shared TypeScript schemas with Zod validation
- **Database Ready**: Drizzle ORM configured for PostgreSQL (prepared for future migration)
- **Storage Interface**: Abstract storage interface allowing easy switching between storage backends

### Authentication and Authorization
- **Current State**: No authentication implemented
- **Prepared Infrastructure**: Session management dependencies installed (connect-pg-simple)

### Data Models
- **Record Schema**: File records with fields for file_no, sec_no, subject, name, drawer, shelf, sequence
- **Validation**: Zod schemas for insert, update, and search operations
- **Type Safety**: Full TypeScript coverage with shared types between client and server

### UI Architecture
- **Component Structure**: Modular component design with reusable UI primitives
- **Layout**: Responsive design with mobile-first approach
- **Navigation**: Tab-based navigation with active state management
- **Modals**: Centralized modal components for edit and delete operations
- **Forms**: Standardized form components with validation feedback

### Development Architecture
- **Monorepo Structure**: Shared types and schemas between client and server
- **TypeScript Configuration**: Strict type checking with path aliases
- **Build Process**: Separate client and server builds with shared dependencies
- **Development Tools**: Runtime error overlay and cartographer for Replit integration

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form, TanStack Query
- **Backend**: Express.js, Node.js with ES modules
- **TypeScript**: Full TypeScript implementation with strict configuration

### UI and Styling
- **Component Library**: Radix UI primitives for accessible components
- **Styling**: Tailwind CSS with PostCSS for processing
- **Icons**: Lucide React for consistent iconography
- **Utilities**: Class Variance Authority for component variants, clsx for conditional classes

### Data Management
- **Client Storage**: Dexie for IndexedDB operations
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Validation**: Zod for runtime type validation
- **Database Driver**: Neon Database serverless driver

### Development Tools
- **Build System**: Vite with custom plugins
- **Development**: TSX for TypeScript execution
- **Bundling**: esbuild for server-side bundling
- **Replit Integration**: Custom Vite plugins for Replit environment

### Utility Libraries
- **Date Handling**: date-fns for date manipulation
- **Routing**: Wouter for lightweight client-side routing
- **Command Interface**: cmdk for command palette functionality
- **Session Management**: connect-pg-simple for PostgreSQL session store (prepared)

### Database Integration
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Migration Tool**: Drizzle Kit for database migrations
- **Connection**: Neon serverless PostgreSQL driver
- **Environment**: DATABASE_URL environment variable required for production