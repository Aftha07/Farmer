# FarmConnect - Crop Buyer Marketplace

## Overview

FarmConnect is a bilingual (English/Kannada) web application that connects farmers with crop buyers. The platform allows farmers to browse available crops and find contact information for buyers interested in purchasing their produce. The application features a clean, mobile-responsive interface with support for multiple crops including arecanut, ginger, corn, rice, coconut, sugarcane, banana, pepper, cocoa, cardamom, and pineapple.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and component-based development
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, modern UI components
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for consistent type safety across the stack
- **API Design**: RESTful API endpoints for crops and buyers data
- **Data Storage**: In-memory storage with fallback to PostgreSQL via Drizzle ORM
- **Development**: Hot module replacement and development middleware integration

### Internationalization
- **Language Support**: Custom React Context for English/Kannada language switching
- **Font Support**: Inter for English text, Noto Sans Kannada for Kannada script
- **Data Structure**: All user-facing content stored with both English and Kannada translations

### Database Schema
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Tables**: 
  - Users (authentication ready)
  - Crops (id, multilingual names/descriptions, image URLs)
  - Buyers (id, multilingual names/locations, contact info, crop associations)
- **Type Safety**: Zod schemas for runtime validation and TypeScript type generation

### Component Architecture
- **Design System**: shadcn/ui components for consistent styling
- **Component Structure**: Atomic design with reusable UI components
- **Responsive Design**: Mobile-first approach with Tailwind CSS breakpoints
- **Accessibility**: Radix UI primitives for keyboard navigation and screen reader support

## External Dependencies

### UI and Styling
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Lucide React**: Modern icon library for consistent iconography
- **Class Variance Authority**: Type-safe utility for component variant management

### Development and Build
- **Vite**: Fast build tool with hot module replacement
- **TypeScript**: Static type checking across frontend and backend
- **ESBuild**: Fast JavaScript bundler for production builds

### Database and ORM
- **Drizzle ORM**: Type-safe SQL query builder and ORM
- **Neon Database**: Serverless PostgreSQL database service
- **Drizzle Kit**: Database migration and introspection tools

### Server and API
- **Express.js**: Web application framework for Node.js
- **TanStack Query**: Server state management and caching
- **Wouter**: Minimalist routing library for React

### Image and Media
- **Unsplash**: External image service for crop photos (placeholder images)

### Fonts and Typography
- **Google Fonts**: Inter for English text, Noto Sans Kannada for multilingual support