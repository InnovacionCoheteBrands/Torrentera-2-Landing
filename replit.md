# Torrentera 2 - Real Estate Landing Page

## Overview

Torrentera 2 is a modern real estate marketing website for a residential development in Huentitán, Guadalajara. The project features a premium landing page showcasing 82 lots and 5 houses available for pre-sale, complete with amenities like pools, gym, sports courts, and controlled access. The site is built as a full-stack application with React frontend and Express backend, designed to capture leads and provide comprehensive property information to potential buyers.

The design has been professionally optimized through multiple iterations, including:
- Complete UX/UI restructuring based on professional design analysis
- Fine-tuned details for spacing, typography, and visual hierarchy
- Enhanced form interactions with golden focus states
- Improved filter usability and active state clarity

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development experience
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom design system based on earth tones and forest green branding
- **UI Components**: Shadcn/ui component library providing consistent, accessible design components
- **State Management**: TanStack Query for server state management and API data fetching
- **Forms**: React Hook Form with Zod validation for robust form handling

### Backend Architecture
- **Server**: Express.js with TypeScript providing RESTful API endpoints
- **Database Integration**: Drizzle ORM configured for PostgreSQL with type-safe database operations
- **Development**: Hot module replacement and development middleware through Vite integration
- **Storage Layer**: Abstracted storage interface supporting both memory storage (development) and database persistence

### Design System
- **Color Palette**: Earth-toned theme with deep forest green primary, warm earth secondary, and soft sage accents
- **Typography**: Inter font family with consistent weight hierarchy (400, 500, 600, 700-800)
- **Layout**: Tailwind spacing system using 4, 8, 16, 24 unit rhythm for consistent visual hierarchy
- **Components**: Card-based layouts, gradient overlays, and premium real estate visual elements

### Content Architecture
- **Hero Section**: Gradient background with prominent calls-to-action and property branding
- **Location Benefits**: Interactive map integration showing proximity to key Guadalajara landmarks
- **Amenities Showcase**: Visual grid system with icons and feature highlights
- **Property Listings**: Filterable display of houses vs. lots with detailed specifications
- **Contact System**: Multi-step form with interest categorization and lead capture

## External Dependencies

### Core Development Stack
- **@neondatabase/serverless**: Neon PostgreSQL database connectivity for production deployment
- **drizzle-orm & drizzle-kit**: Type-safe database ORM and migration tools
- **@tanstack/react-query**: Server state management and API caching
- **wouter**: Lightweight React routing solution

### UI and Styling
- **@radix-ui/***: Comprehensive accessible component primitives (dialogs, dropdowns, forms, etc.)
- **tailwindcss**: Utility-first CSS framework with custom configuration
- **class-variance-authority**: Component variant management for design system consistency
- **lucide-react**: Icon library providing consistent visual elements

### Form and Validation
- **react-hook-form**: Performant form state management
- **@hookform/resolvers**: Form validation integration
- **zod**: Runtime type validation and schema definition

### Additional Tools
- **date-fns**: Date manipulation utilities
- **embla-carousel-react**: Smooth carousel/slider functionality for image galleries
- **cmdk**: Command palette and search functionality

### Development Environment
- **tsx**: TypeScript execution for Node.js development
- **esbuild**: Fast JavaScript bundler for production builds
- **@replit/vite-plugin-***: Replit-specific development and debugging tools