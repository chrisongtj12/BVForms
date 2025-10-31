# Speedoc Vaccination Form Assistant

## Overview

This is a specialized medical productivity application designed for Speedoc healthcare professionals to streamline baby vaccination documentation. The application generates clinical notes in a standardized format for different vaccination milestones (2-month, 4-month, 6-month, 12-month visits). It's built as a single-page application that prioritizes speed, clarity, and workflow efficiency for medical professionals.

The application uses milestone-based templates containing pre-configured vaccine lists with dosage sequences. Healthcare professionals can select a milestone, customize vaccine selections and lot numbers, add optional notes, and generate formatted clinical output ready to paste into Avixo (their medical records system).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Tooling:**
- React with TypeScript in a single-page application (SPA) architecture
- Vite as the build tool and development server
- Wouter for lightweight client-side routing (only two routes: Home and NotFound)
- TanStack Query (React Query) for state management and data fetching

**UI Component System:**
- Shadcn UI component library with Radix UI primitives
- Tailwind CSS for styling with custom design tokens
- "New York" style variant configured in components.json
- Custom design system inspired by clinical software and productivity tools (Linear, Notion)
- Inter font family from Google Fonts for all typography

**State Management Strategy:**
- LocalStorage for persistent client-side data (vaccine templates and global lot numbers)
- React hooks for local component state
- No backend database integration currently implemented - all data is stored client-side
- Migration logic exists to upgrade stored data schemas when the application changes

**Key Design Principles:**
- Clean, efficiency-focused design prioritizing information density
- Speed-first interaction patterns (minimal clicks, persistent context)
- Medical-grade precision and consistency in UI
- Single-page workflow with no navigation disruption

### Backend Architecture

**Server Framework:**
- Express.js server with TypeScript
- Currently minimal backend implementation - primarily serving the Vite-built frontend
- Storage interface defined but using in-memory implementation (MemStorage class)
- Routes defined but not actively used - application is client-side focused

**Development vs Production:**
- Development mode uses Vite middleware for HMR (Hot Module Replacement)
- Production mode serves pre-built static assets
- Replit-specific plugins for development tooling (cartographer, dev-banner, runtime-error-modal)

**Backend Note:**
The backend is currently a minimal Express server scaffold. The application operates entirely client-side with LocalStorage persistence. The storage interface exists for future expansion but is not actively used.

### Data Storage Solutions

**Current Implementation:**
- LocalStorage for all persistent data (vaccine templates, global lot numbers, user settings)
- JSON serialization for complex objects
- No database currently connected

**Schema Definition:**
- Drizzle ORM configured for PostgreSQL (drizzle.config.ts points to DATABASE_URL)
- Schema defined in shared/schema.ts using Zod for validation
- Three main entity types: Vaccine, MilestoneTemplate, GlobalVaccineLot
- Database integration exists in configuration but is not actively used by the application

**Future Database Architecture:**
The application is configured to use PostgreSQL via Drizzle ORM with Neon serverless driver. The schema defines:
- Vaccines with name, dosage sequence, lot number, and checked status
- Milestone templates containing vaccine collections
- Global vaccine lot numbers for auto-population

The current implementation does not execute database operations - everything is client-side. This allows the application to work without database provisioning but limits multi-device synchronization.

### External Dependencies

**UI Component Libraries:**
- @radix-ui/* components (20+ primitives for accessible UI components)
- class-variance-authority for component variant styling
- cmdk for command menu functionality
- embla-carousel-react for carousel components
- lucide-react for icons

**Database & ORM (Configured but not actively used):**
- @neondatabase/serverless for PostgreSQL connection
- drizzle-orm as the ORM layer
- drizzle-zod for schema validation
- connect-pg-simple for potential session storage

**Form & Validation:**
- react-hook-form for form state management
- @hookform/resolvers for validation integration
- zod for schema validation (used extensively in shared/schema.ts)

**Date Handling:**
- date-fns for date formatting and manipulation

**Development Tools:**
- @replit/* plugins for Replit-specific development features
- esbuild for production builds
- tsx for running TypeScript in development

**Styling:**
- Tailwind CSS with PostCSS
- tailwind-merge and clsx for conditional class composition
- Custom CSS variables for theming (light mode defined in index.css)

**Note on Database:**
While Drizzle ORM and Neon PostgreSQL drivers are installed and configured, the application currently operates without database connectivity. All data persistence uses browser LocalStorage. The database configuration exists as infrastructure for future enhancement where data needs to be synchronized across devices or backed up centrally.