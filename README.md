# Dimsum Mamak Chay - Frontend Application

Vue 3 + TypeScript + TailwindCSS frontend untuk aplikasi Dimsum Mamak Chay.

## 📋 Prerequisites

- Node.js 16+ (download dari https://nodejs.org/)
- npm atau yarn
- Supabase account (https://supabase.com/)

## 🚀 Quick Start

### 1. Setup Environment

```bash
# Copy .env.example ke .env.local
cp .env.example .env.local

# Edit .env.local dengan kredensial Supabase Anda
# VITE_SUPABASE_URL=https://your-project.supabase.co
# VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 2. Install Dependencies

```bash
# Menggunakan npm
npm install

# Atau menggunakan yarn
yarn install

# Atau menggunakan pnpm
pnpm install
```

### 3. Run Development Server

```bash
# Mulai development server
npm run dev

# Aplikasi akan berjalan di http://localhost:5173
```

### 4. Build untuk Production

```bash
# Build application
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/          # Vue components (UI, Layout, Admin, Public)
│   ├── pages/              # Page components (Public & Admin pages)
│   ├── services/           # API integration services
│   ├── stores/             # Pinia stores (state management)
│   ├── utils/              # Utility functions
│   ├── types/              # TypeScript type definitions
│   ├── composables/        # Vue composables
│   ├── assets/             # Static assets & styles
│   ├── App.vue             # Root component
│   ├── main.ts             # Entry point
│   └── router.ts           # Vue Router setup
├── public/                 # Public static files
├── package.json            # Dependencies
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
└── index.html              # HTML template
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌐 Environment Variables

Copy `.env.example` ke `.env.local` dan update dengan values Anda:

```env
# Supabase Credentials
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key

# API Configuration
VITE_API_TIMEOUT=30000
VITE_API_RETRY_ATTEMPTS=3

# App Configuration
VITE_APP_NAME=Dimsum Mamak Chay
VITE_APP_VERSION=1.0.0
VITE_ENV=development
```

## 📚 Tech Stack

- **Vue 3** - Progressive JavaScript framework
- **TypeScript** - Type-safe JavaScript
- **Vite** - Next generation build tool
- **TailwindCSS** - Utility-first CSS framework
- **PrimeVue** - Vue UI component library
- **Pinia** - Vue state management
- **Supabase** - Backend-as-a-Service
- **Axios** - HTTP client
- **ApexCharts** - Chart library

## 🔐 Access Credentials (Demo)

Untuk testing, gunakan credentials ini di login page:

```
Email: admin@dimsummamakchay.com
Password: demo123456
```

## 📖 Pages

### Public Pages
- `/` - Home page dengan hero section, produk terlaris
- `/produk` - Product catalog dengan search & filter
- `/pesan` - Order form untuk pemesanan online
- `/login` - Admin login page

### Admin Pages (Protected)
- `/admin/dashboard` - KPI & analytics dashboard
- `/admin/products` - Product management
- `/admin/orders` - Order management & tracking
- `/admin/customers` - Customer directory & CRM
- `/admin/inventory` - Stock management

## 🎨 Design System

### Colors
- Primary (Orange): `#FB923C`
- Success (Lime): `#84CC16`
- Background (White): `#FFFFFF`
- Highlight (Cream): `#FFF7ED`

### Components
Lihat `src/components/ui/` untuk reusable UI components:
- Button
- Input
- Select
- Modal
- Card
- Badge
- Toast
- Table
- Skeleton

## 🐛 Troubleshooting

### Port already in use
```bash
# Run pada port berbeda
npm run dev -- --port 5174
```

### Module not found
```bash
# Clear node_modules dan reinstall
rm -rf node_modules package-lock.json
npm install
```

### Supabase connection error
Periksa:
1. `.env.local` has correct credentials
2. Supabase project is active
3. Anon key has correct permissions
4. Network is accessible

## 📝 Development Notes

- Frontend menggunakan **Vite** untuk fast HMR (Hot Module Replacement)
- **Pinia** untuk state management (lebih simple dari Vuex)
- **PrimeVue** untuk professional UI components
- **TailwindCSS** untuk responsive design
- **TypeScript** untuk type safety

## 🚀 Deployment

### Deploy ke Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Login ke Vercel
vercel login

# Deploy
vercel --prod
```

Setelah deployment, update environment variables di Vercel dashboard.

## 📞 Support

Untuk bantuan:
1. Check dokumentasi di `../TAHAP_4_FRONTEND_ARCHITECTURE.md`
2. Check component docs di component files
3. Check example pages di `src/pages/`

---

**Ready to develop!** 🎉
