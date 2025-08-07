# VibeForge OSS+ - SaaS Project Ideas Platform

## Overview

VibeForge OSS+ is a full-stack web application that enables developers and makers to create and manage SaaS project ideas using natural language. The platform provides a comprehensive interface for brainstorming, categorizing, and tracking the development lifecycle of various SaaS concepts across multiple categories including e-commerce, fintech, healthcare, and productivity tools.

The application serves as a centralized hub for project ideation with features for creating, editing, filtering, and organizing project concepts. It's designed to help indie developers, startups, and technical product managers streamline their project planning workflow.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React with TypeScript**: Modern component-based architecture using functional components and hooks
- **Routing**: Client-side routing implemented with Wouter for lightweight navigation
- **State Management**: TanStack React Query for server state management and caching
- **Styling**: TailwindCSS with shadcn/ui component library providing a consistent dark theme design system
- **Form Management**: React Hook Form with Zod validation for type-safe form handling
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Express.js**: RESTful API server with middleware for JSON parsing and request logging
- **MVC Pattern**: Organized into controllers, services, and models for separation of concerns
- **TypeScript**: Full type safety across the entire backend stack
- **Data Layer**: Service layer abstracts database operations from controllers

### Data Storage Solutions
- **PostgreSQL**: Primary database using Neon serverless PostgreSQL
- **Drizzle ORM**: Type-safe database interactions with PostgreSQL dialect
- **Schema Design**: Well-defined schema with enums for categories and statuses
- **Migrations**: Database schema versioning through Drizzle migrations

### API Design
- **RESTful Endpoints**: Standard CRUD operations for project ideas
- **Filtering Support**: Query parameter-based filtering by category, status, and search terms
- **Error Handling**: Centralized error handling with proper HTTP status codes
- **Request Validation**: Input validation using Zod schemas shared between frontend and backend

### Development Architecture
- **Monorepo Structure**: Organized into client, server, and shared directories
- **Shared Types**: Common TypeScript definitions and Zod schemas in shared directory
- **Development Server**: Vite development server with Express backend integration
- **Hot Module Replacement**: Fast development workflow with HMR support

### UI/UX Architecture
- **Design System**: Consistent component library with Radix UI primitives
- **Responsive Design**: Mobile-first approach with responsive grid layouts
- **Dark Theme**: Custom dark theme implementation with CSS variables
- **Accessibility**: Built on Radix UI for accessibility compliance
- **Interactive Components**: Modal dialogs, forms, and filtering interfaces

## External Dependencies

- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **Drizzle ORM**: Database ORM with TypeSQL support and PostgreSQL integration
- **TanStack React Query**: Server state management and data fetching
- **Radix UI**: Accessible component primitives for building the UI
- **shadcn/ui**: Pre-built component library based on Radix UI
- **React Hook Form**: Form state management and validation
- **Zod**: Runtime type validation and schema definition
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Wouter**: Lightweight client-side routing
- **date-fns**: Date formatting and manipulation utilities
- **Lucide React**: Icon library for consistent iconography
- **Vite**: Build tool and development server