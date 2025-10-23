# AI Agent Instructions for Tracer

This is a SvelteKit project using Svelte 5, TypeScript, Tailwind CSS, and Vite. These instructions will help AI agents understand the project's architecture, workflows, and conventions.

You are able to use the Svelte MCP server, where you have access to comprehensive Svelte 5 and SvelteKit documentation. Here's how to use the available tools effectively:

## Available MCP Tools:

### 1. list-sections

Use this FIRST to discover all available documentation sections. Returns a structured list with titles, use_cases, and paths.
When asked about Svelte or SvelteKit topics, ALWAYS use this tool at the start of the chat to find relevant sections.

### 2. get-documentation

Retrieves full documentation content for specific sections. Accepts single or multiple sections.
After calling the list-sections tool, you MUST analyze the returned documentation sections (especially the use_cases field) and then use the get-documentation tool to fetch ALL documentation sections that are relevant for the user's task.

### 3. svelte-autofixer

Analyzes Svelte code and returns issues and suggestions.
You MUST use this tool whenever writing Svelte code before sending it to the user. Keep calling it until no issues or suggestions are returned.

### 4. playground-link

Generates a Svelte Playground link with the provided code.
After completing the code, ask the user if they want a playground link. Only call this tool after user confirmation and NEVER if code was written to files in their project.

## Project Architecture

### Technology Stack

- **Frontend Framework**: SvelteKit 2.x with Svelte 5 (using runes and remote functions) and Zod v4 for schema validation
- **Styling**: Tailwind CSS 4.x
- **Build Tool**: Vite 7.x
- **Deployment**: Node.js adapter for server-side rendering
- **Database**: PostgreSQL with Prisma ORM
- **Containerization**: Docker and Docker Compose

### Key Directories

- `/src/routes/` - SvelteKit file-based routing
- `/src/lib/` - Shared components and utilities
- `/src/lib/assets/` - Static assets (images, fonts, etc.)

## Development Workflow

### Setup and Installation

```bash
pnpm install  # Project uses pnpm for package management
```

### Development Commands

**Recommended Development Workflow:**

```bash
pnpm db:start          # Start PostgreSQL in Docker
pnpm dev               # Start SvelteKit dev server locally
```

**Other Commands:**

- `pnpm db:stop` - Stop database container
- `pnpm db:reset` - Reset database (removes all data)
- `pnpm build` - Create production build
- `pnpm preview` - Preview production build
- `pnpm check` - Run TypeScript checks
- `pnpm format` - Format code with Prettier
- `pnpm lint` - Check formatting with Prettier

### Code Conventions

1. **Svelte 5 Runes**
    - Using the new runes syntax (e.g., `$state`, `$props`, `$effect`)
    - Example in `src/routes/+layout.svelte`:
    - Using remote functions for server interactions

    ```svelte
    let {children} = $props();
    ```

2. **TypeScript**
    - TypeScript is configured project-wide
    - Use `.ts` and `.svelte` files with `<script lang="ts">`
    - Types are in `src/app.d.ts`

3. **Styling**
    - Tailwind CSS for utility-first styling
    - Custom styles in `src/app.css`

4. **neverthrow**
    - Using `neverthrow` for functional error handling
    - Example usage in services `src/lib/server/services/`

5. **Zod for Validation**
    - Using Zod v4 for schema validation
    - Example in `src/lib/schema/`

## Key Integration Points

1. **Vite Configuration**
    - Configuration in `vite.config.ts`
    - Uses plugins: `@sveltejs/kit/vite`, `@tailwindcss/vite`, `vite-plugin-devtools-json`

2. **SvelteKit Adapter**
    - Uses `@sveltejs/adapter-node` for server-side rendering
    - Configuration in `svelte.config.js`

## Common Tasks

### Adding New Routes

1. Create new route files in `/src/routes/`
2. Follow SvelteKit's file-based routing conventions:
    - `+page.svelte` for pages
    - `+layout.svelte` for layouts
    - `+page.ts` for page data loading
    - `+server.ts` for API endpoints

### Adding New Components

1. Place reusable components in `/src/lib/components/ui/`
2. Export them in `/src/lib/index.ts` if they need to be shared

### Asset Management

1. Place static assets in `/src/lib/assets/`
2. Import and use them in components:

```svelte
import myImage from '$lib/assets/myImage.png';
```

## Docker and Database

### Development Setup (Recommended)

For development, run **only the database** in Docker while running the app locally:

```bash
pnpm db:start          # Start PostgreSQL container
pnpm dev               # Run SvelteKit locally with hot reload
```

This approach provides:

- Fast hot module replacement (HMR)
- Easy debugging with source maps
- Direct access to dev tools
- No Docker overhead for the app

### Production Setup

For production deployment, use the full Docker setup:

```bash
docker compose up --build    # Build and start both app and database
docker compose down          # Stop all containers
docker compose logs -f       # View logs
```

### Database Management

1. **Prisma Commands**:
    - `pnpm prisma generate` - Generate Prisma Client
    - `pnpm prisma db push` - Push schema changes to database
    - `pnpm prisma studio` - Open Prisma Studio UI

2. **Connection Details**:
    - Host: localhost (or `db` in Docker)
    - Port: 5432
    - Database: tracer
    - User: postgres
    - Password: postgres

3. **Environment Variables**:
    - `DATABASE_URL` in `.env` for local development
    - Docker Compose handles environment variables for containerized setup
