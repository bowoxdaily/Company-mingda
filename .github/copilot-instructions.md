# Ptmingda (MINGDA Footwear) - AI Coding Agent Instructions

## Project Overview

Monorepo for MINGDA Footwear company website containing:

- **next-fe/**: Next.js 16 frontend (TypeScript, Tailwind CSS v4) - Company profile and recruitment system
- **laravel-backend/**: Laravel 12 API backend (PHP 8.2) - Planned data persistence layer

The frontend is currently standalone with mock data; backend integration is documented but not yet implemented.

## Architecture & Key Concepts

### Frontend (Next.js)

- **App Router structure**: All routes in `next-fe/app/` with folder-based routing
- **Layout pattern**: `app/layout.tsx` provides global `<Header>` and `<Footer>` wrapping all pages
- **Component organization**: Shared components in `app/components/` (Header, Footer, Button, Card)
- **Styling approach**: Tailwind CSS v4 with inline utility classes; custom theme variables in `globals.css`
- **Client interactivity**: Use `'use client'` directive for state/event handlers (see `app/contact/page.tsx`, `app/careers/page.tsx`)

### Backend (Laravel)

- **Laravel Boost integration**: Uses `laravel/boost` package with MCP server capabilities (see `boost.json`, `.cursor/rules/laravel-boost.mdc`)
- **Fresh installation**: Only default Laravel 12 scaffolding exists; no custom API routes yet
- **Planned API endpoints**: Documented in `next-fe/BACKEND_INTEGRATION.md` (contact form, job applications)

### Project Structure

```
Ptmingda/
├── .github/                    # GitHub configuration
├── next-fe/                    # Frontend application
│   ├── app/
│   │   ├── components/         # Reusable React components
│   │   ├── (about|products|careers|contact)/  # Feature pages
│   │   ├── layout.tsx          # Root layout with Header/Footer
│   │   ├── page.tsx            # Homepage
│   │   └── globals.css         # Tailwind + custom CSS variables
│   ├── public/                 # Static assets
│   └── BACKEND_INTEGRATION.md  # Integration guide (critical reference)
└── laravel-backend/            # Backend API
    ├── app/Http/Controllers/   # API controllers (create here)
    ├── routes/web.php          # Web routes (use api.php for API)
    ├── .cursor/rules/          # Laravel Boost coding standards
    └── boost.json              # Boost MCP configuration
```

## Development Workflows

### Frontend Development

```powershell
cd next-fe
npm run dev          # Start dev server (localhost:3000)
npm run build        # Production build
npm run lint         # Run ESLint
```

### Backend Development

```powershell
cd laravel-backend
composer run dev     # Concurrent: server + queue + vite (see composer.json)
php artisan test     # Run PHPUnit tests
php artisan tinker   # REPL for debugging
```

### Quick Setup (First Time)

```powershell
# Backend
cd laravel-backend
composer run setup   # Install deps, generate key, migrate, build assets

# Frontend
cd next-fe
npm install
npm run dev
```

## Code Conventions

### Frontend (Next.js/TypeScript)

- **TypeScript**: Strict mode enabled; use explicit types for props and state
- **Component structure**:
  - Client components (`'use client'`) for interactivity (forms, modals, state)
  - Server components by default for static content
- **Styling**:
  - Tailwind utility classes directly in JSX (`className="bg-blue-600 text-white px-4 py-2"`)
  - Responsive modifiers: `md:`, `lg:` for breakpoints
  - Custom colors: Blue brand palette (`blue-600`, `blue-700`, `blue-800`)
- **Forms**:
  - Controlled components with React state (see `app/contact/page.tsx` line 7-19)
  - File uploads use `<input type="file">` with `FormData` (see `app/careers/page.tsx`)
- **Navigation**: Use Next.js `<Link>` from `next/link` (see `app/components/Header.tsx`)

### Backend (Laravel)

**Follow `.cursor/rules/laravel-boost.mdc` strictly** - key points:

- **PHP 8.2 features**: Use constructor property promotion, typed properties, return types
- **Laravel 12 patterns**:
  - Controllers: Create via `php artisan make:controller --api`
  - Validation: Always use Form Request classes, never inline validation
  - Database: Prefer Eloquent over `DB::` facade; use eager loading to prevent N+1
  - API responses: Use Eloquent API Resources for structured JSON
- **Configuration**: Never use `env()` outside config files; use `config('app.name')`
- **Testing**: Write feature tests for API endpoints; use `--no-interaction` flag for artisan commands in scripts

## Integration Points

### Frontend → Backend Communication (Planned)

Reference `next-fe/BACKEND_INTEGRATION.md` for implementation:

- **Environment**: Add `NEXT_PUBLIC_API_URL=http://localhost:8000/api` to `next-fe/.env.local`
- **API calls**: Use `fetch()` with `process.env.NEXT_PUBLIC_API_URL` prefix
- **Endpoints to create**:
  - `POST /api/contact` - Contact form submission
  - `POST /api/careers/apply` - Job application (multipart/form-data for resume upload)
  - `GET /api/careers/jobs` - Job listings (optional, currently hardcoded)

### CORS Configuration

When implementing backend, configure Laravel CORS to allow `http://localhost:3000` origin.

## Project-Specific Patterns

### Form Handling Pattern

Both contact and careers forms follow this pattern:

```typescript
const [formData, setFormData] = useState({...});

const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const { name, value } = e.target;
  setFormData({ ...formData, [name]: value });
};

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  // TODO: Replace console.log with fetch() API call
  console.log('Form submitted:', formData);
  alert('Success message');
  // Reset form
};
```

### UI Component Conventions

- **Cards**: White background, rounded corners, shadow (`bg-white rounded-lg shadow-md p-6`)
- **Buttons**: Blue primary color, full rounded (`bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700`)
- **Hero sections**: Gradient background (`bg-gradient-to-br from-blue-600 to-blue-800`)
- **Icons**: Emoji placeholders (📍, 📞, ✉️) - replace with proper icon library if needed

### Data Structures

**Job listings** (currently hardcoded in `app/careers/page.tsx`):

```typescript
interface Job {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  requirements: string[];
}
```

## Common Tasks

### Adding a New Page

1. Create folder in `next-fe/app/` (e.g., `app/services/`)
2. Add `page.tsx` with default export function
3. Add navigation link to `app/components/Header.tsx` (desktop + mobile menus)
4. Follow existing page structure: hero section → content sections

### Creating API Endpoint

1. `cd laravel-backend`
2. `php artisan make:controller Api/ContactController --api --no-interaction`
3. `php artisan make:request StoreContactRequest --no-interaction`
4. Add route in `routes/api.php` (create if missing)
5. Implement validation in Form Request, logic in controller
6. Update `next-fe/BACKEND_INTEGRATION.md` with endpoint details

### Updating Company Information

- Contact details: `app/components/Footer.tsx` (lines 80-100)
- About page content: `app/about/page.tsx`
- Job listings: `app/careers/page.tsx` (lines 26-100)

## Critical Files to Reference

- **Frontend patterns**: `app/contact/page.tsx` (form handling), `app/components/Header.tsx` (navigation)
- **Backend standards**: `.cursor/rules/laravel-boost.mdc` (mandatory Laravel conventions)
- **Integration guide**: `next-fe/BACKEND_INTEGRATION.md` (API contract documentation)
- **Development scripts**: `laravel-backend/composer.json` (see `scripts` section)

## Notes

- Frontend is production-ready; backend is scaffolding only
- No API routes implemented yet - forms currently log to console
- Database migrations exist but no custom tables defined
- Windows PowerShell environment - use `;` for command chaining, not `&&`
