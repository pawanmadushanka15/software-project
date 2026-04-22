# GlamourX - Multi-Branch Salon Management System (Frontend)

A premium, modern, and responsive frontend for a multi-branch salon management system built with **React + Vite + Tailwind CSS**.

![React](https://img.shields.io/badge/React-19-blue)
![Vite](https://img.shields.io/badge/Vite-8-purple)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4-teal)

## 🎨 Design

- **Theme**: Black & Gold luxury aesthetic
- **Typography**: Playfair Display (headings) + Inter (body)
- **Effects**: Glassmorphism, hover animations, gradient accents
- **Responsive**: Desktop, Tablet, and Mobile optimized

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📁 Project Structure

```
src/
├── assets/              # Static assets
├── components/
│   ├── common/          # Navbar, Footer, SectionTitle, PageBanner, CTASection
│   ├── cards/           # BranchCard, ServiceCard, StaffCard, ReviewCard, StatsCard
│   ├── dashboard/       # DashboardSidebar, DashboardHeader, DataTable
│   └── forms/           # (Ready for form components)
├── data/                # Static/dummy data
├── hooks/               # Custom React hooks
├── layouts/             # PublicLayout, DashboardLayout
├── pages/
│   ├── public/          # Customer-facing pages
│   ├── auth/            # Login page
│   └── dashboard/       # Admin & Manager pages
├── routes/              # React Router configuration
└── utils/               # Helper functions
```

## 📄 Pages

### Public Pages
| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, branches, services, testimonials |
| Branches | `/branches` | All 3 branch cards |
| Branch Details | `/branches/:slug` | Full branch info, services, staff |
| Services | `/services` | Filterable service catalog |
| Our Team | `/staff` | Staff directory with branch filter |
| Booking | `/booking` | Multi-step booking form with summary |
| About | `/about` | Story, mission, values, team |
| Contact | `/contact` | Contact form, branch info, map |

### Auth
| Page | Route | Description |
|------|-------|-------------|
| Login | `/login` | Admin/Manager login + demo access |

### Super Admin Dashboard
| Page | Route |
|------|-------|
| Dashboard | `/admin/dashboard` |
| Branches | `/admin/branches` |
| Services | `/admin/services` |
| Staff | `/admin/staff` |
| Appointments | `/admin/appointments` |
| Reviews | `/admin/reviews` |
| Transactions | `/admin/transactions` |
| Settings | `/admin/settings` |

### Branch Manager Dashboard
| Page | Route |
|------|-------|
| Dashboard | `/manager/dashboard` |
| Services | `/manager/services` |
| Staff | `/manager/staff` |
| Appointments | `/manager/appointments` |
| Reviews | `/manager/reviews` |
| Settings | `/manager/settings` |

## 🔧 Tech Stack

- **React 19** — UI library
- **Vite 8** — Build tool
- **Tailwind CSS 4** — Utility-first styling
- **React Router DOM 7** — Client-side routing
- **Lucide React** — Icon library
- **Chart.js + react-chartjs-2** — Dashboard charts

## 📋 Notes

- **Frontend Only** — No backend or database code
- **Dummy Data** — All data is static (see `src/data/index.js`)
- **API-Ready** — Structured for easy backend integration later
- **Reusable Components** — Modular card, table, and form components
