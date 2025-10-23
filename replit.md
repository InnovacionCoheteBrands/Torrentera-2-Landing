# Overview

Torrentera 2 is a real estate landing page application for a residential development in Huentitán, Guadalajara. The project is a full-stack web application that showcases a premium residential community featuring terrenos (lots) and houses with exclusive amenities. The application serves as a marketing and lead generation platform for potential buyers interested in this gated community development.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing with a single-page application structure
- **UI Framework**: Shadcn/ui component library built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with custom design system following the design guidelines, featuring earth-tone color palette (forest green, warm earth, soft sage)
- **State Management**: TanStack Query for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Language**: TypeScript for full-stack type safety
- **Database ORM**: Drizzle ORM for type-safe database operations and schema management
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development, designed to easily swap for database persistence

## Component Structure
- **Landing Page Sections**: Modular components including Hero, LocationBenefits, Amenities, Properties, and ContactForm
- **Navigation**: Responsive navbar with smooth scrolling to page sections
- **Forms**: Contact form with validation and mock submission handling
- **Design System**: Consistent spacing, typography, and color schemes following premium real estate aesthetic

## Data Storage Solutions
- **Development**: In-memory storage for user data and form submissions
- **Schema**: PostgreSQL-compatible schema defined with Drizzle for users table
- **Migration System**: Drizzle Kit for database schema migrations and version control

## External Dependencies
- **Database**: Neon Database (PostgreSQL) for production data persistence, storing leads from contact form
- **Email Service**: Resend for transactional email notifications (3,000 emails/month free tier)
- **UI Components**: Radix UI primitives for accessible component foundations
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Icons**: Lucide React for consistent iconography
- **Date Utilities**: date-fns for date manipulation and formatting
- **Development Tools**: ESBuild for server-side bundling and tsx for development execution

## Lead Capture System
- **Database Table**: `leads` table stores contact form submissions with fields: nombre, email, telefono, interes, mensaje (optional), createdAt
- **API Endpoints**: 
  - POST /api/leads - Creates new lead and triggers email notification
  - GET /api/leads - Retrieves all leads (for future admin panel)
- **Email Notifications**: Automated emails sent to ventas.torrentera2@viterrainmobiliaria.com and carlos@cohetebrands.com using Resend service with professional HTML template
- **Validation**: Zod schema validates all required fields (nombre, email, telefono, interes) with mensaje being optional
- **Error Handling**: User-friendly error messages for validation failures and submission errors

## Deployment Configuration
- **Production Build**: Vite builds client-side assets, ESBuild bundles server code
- **Asset Management**: Attached assets folder for property images and branding materials
- **Environment**: Replit-optimized with development banner and cartographer integration