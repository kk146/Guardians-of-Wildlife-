# Guardians of Wildlife — VanyaRaksha Conservation Portal

A Single Page Application (SPA) built with **React**, **Redux**, **Redux-Thunk**, **React Router**, **Tailwind CSS**, **React Icons**, and **Recharts** to inform citizens about wildlife conservation, endangered/vulnerable/threatened/imported/extinct species, national government programs, volunteering, and conservation blogs.

## Key Features
- **Save Wildlife Dashboard (`/`)**: Hero Carousel, National Conservation Metrics, Why Conservation Matters, Climate Change & Sustainability overview, Flagship Programs preview, Upcoming Government Events with RSVP persistence, and Reputed Conservation Leaders.
- **Wildlife Directory (`/wildlife`)**: Dynamic API-driven species catalog with category filtering (`Endangered Species`, `Vulnerable`, `Threatened Species`, `Imported Species`, `Extinct`), search, interactive Recharts Pie & Bar charts, detailed species modal, and persistent Favorites/Adoption via `localStorage`.
- **Government Programs (`/programs` & `/programs/:id`)**: Card & Table view toggle, search, category filters, pagination, budget allocation chart, and individual Program Detail pages with multi-year impact Area Charts (including the 24/7 Anonymous Wildlife Cruelty & Rescue Helpline).
- **Join Team (`/join-team`)**: 20,000+ Volunteers banner, link to Our Work (`/programs`), Symbolic Animal Adoption (persisted in `localStorage`), validated Volunteer Registration Form with conditional **India Identity Card (Aadhaar)** validation for Indian citizens, and Subordinate Government Officers spotlight.
- **Conservation Blogs (`/blog`)**: Dynamic API-driven articles with external publication links, category filters, search, bookmarks (`localStorage`), and an in-page article reader modal.
- **Contact Us (`/contact`)**: Validated query & wildlife cruelty reporting form with reference ticket generation + interactive FAQ Accordion.
- **Privacy Policy & Terms Modal**: Accessible from the Footer and Volunteer Registration form.

## Connecting Sheet2API (Excel / Google Sheets)
By default, the app fetches dynamic JSON endpoints from `public/api/*.json`. To connect your own Sheet2API endpoints generated from the provided Google Sheets:

1. Copy `.env.example` to `.env`.
2. Set `VITE_WILDLIFE_API_URL`, `VITE_PROGRAMS_API_URL`, and `VITE_BLOGS_API_URL` to your Sheet2API URLs.
3. Optionally configure `VITE_VOLUNTEER_POST_URL` and `VITE_CONTACT_POST_URL` for POST submissions (automatically falls back to `localStorage` if not set).

## Local Development & Testing

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run React Testing Library unit tests
npm test

# Build for production
npm run build
```

## Deployment (Vercel / Netlify)
SPA rewrite rules are pre-configured in `vercel.json` and `netlify.toml`. Connect your GitHub repository to Vercel or Netlify and set the build command to `npm run build` and output directory to `dist`.
