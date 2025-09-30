# Admin Dashboard

A comprehensive Next.js 14 admin dashboard application built with TypeScript, Tailwind CSS, and shadcn/ui components.

## Features

### 🔐 Authentication
- Secure login with email/password
- Token-based authentication with refresh tokens
- Protected routes with automatic redirects
- Auto-logout on token expiry
- Password change functionality

### 📊 Dashboard
- Overview statistics cards (users, subscriptions, revenue, visitors)
- Interactive revenue charts with trends
- User growth analytics
- Recent activity feed
- Quick action buttons

### 👥 User Management
- Comprehensive user listing with pagination
- User creation and editing forms
- User status management (activate/deactivate/suspend)
- User details view with subscriptions and usage
- Bulk operations for multiple users
- Export user data functionality

### 💳 Plan Management
- Plan listing with status indicators
- Plan creation and editing forms
- Plan activation/deactivation
- Plan analytics and subscription counts
- Plan pricing and feature management

### 📋 Subscription Management
- Subscription listing with status filters
- Subscription details and history
- Subscription lifecycle management (pause/resume/cancel)
- Subscription upgrades/downgrades
- Revenue and churn analytics
- Subscription export functionality

### 🛠️ Tool Management
- Tool listing with usage statistics
- Tool creation and editing forms
- Tool activation/deactivation
- Tool usage analytics
- User usage tracking per tool

### 👁️ Visitor Analytics
- Visitor overview dashboard
- Geographic visitor distribution
- Device and browser analytics
- Traffic source analysis
- Visitor behavior insights
- Export visitor data

### 📈 Reports & Exports
- Comprehensive reporting system
- Data export in multiple formats (CSV, Excel, PDF)
- Scheduled report generation
- Custom date range filtering
- Report sharing functionality

### ⚙️ System Administration
- System health monitoring
- Performance metrics dashboard
- Cache management
- Database status monitoring
- Maintenance mode controls
- System logs viewer

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: React Query (TanStack Query)
- **HTTP Client**: Axios
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **Charts**: Recharts
- **Notifications**: React Hot Toast

## Project Structure

```
src/
├── app/
│   ├── (auth)/
│   │   └── login/
│   │       └── page.tsx
│   ├── (dashboard)/
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── users/
│   │   │   └── page.tsx
│   │   ├── plans/
│   │   │   └── page.tsx
│   │   ├── subscriptions/
│   │   │   └── page.tsx
│   │   ├── tools/
│   │   │   └── page.tsx
│   │   ├── visitors/
│   │   │   └── page.tsx
│   │   ├── reports/
│   │   │   └── page.tsx
│   │   ├── system/
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── loading.tsx
├── components/
│   ├── ui/ (shadcn components)
│   ├── auth/
│   │   ├── LoginForm.tsx
│   │   └── ProtectedRoute.tsx
│   ├── dashboard/
│   │   ├── StatsCards.tsx
│   │   ├── RevenueChart.tsx
│   │   └── UserGrowthChart.tsx
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   └── Navigation.tsx
│   ├── common/
│   │   ├── DataTable.tsx
│   │   ├── SearchInput.tsx
│   │   ├── FilterDropdown.tsx
│   │   └── ExportButton.tsx
│   └── providers/
│       └── Providers.tsx
├── lib/
│   ├── api.ts
│   ├── auth.ts
│   ├── utils.ts
│   └── validations.ts
├── hooks/
│   ├── useAuth.ts
│   ├── useUsers.ts
│   ├── usePlans.ts
│   ├── useSubscriptions.ts
│   ├── useTools.ts
│   └── useVisitors.ts
├── types/
│   ├── auth.ts
│   ├── user.ts
│   ├── plan.ts
│   ├── subscription.ts
│   ├── tool.ts
│   └── visitor.ts
├── contexts/
│   └── AuthContext.tsx
└── config/
    └── env.ts
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd admin-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_APP_NAME=Admin Dashboard
NEXT_PUBLIC_APP_VERSION=1.0.0
NODE_ENV=development
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Integration

The application is designed to work with a REST API. All API endpoints are configured in `src/lib/api.ts`. The expected API structure includes:

### Authentication Endpoints
- `POST /api/admin/login` - Admin login
- `POST /api/admin/auth/logout` - Admin logout
- `GET /api/admin/auth/me` - Get current admin
- `POST /api/admin/auth/password/change` - Change password

### Dashboard Endpoints
- `GET /api/admin/dashboard` - Main dashboard data
- `GET /api/admin/dashboard/stats` - Dashboard statistics
- `GET /api/admin/dashboard/analytics` - Analytics data

### User Management Endpoints
- `GET /api/admin/users` - List users (paginated)
- `POST /api/admin/users` - Create user
- `GET /api/admin/users/{id}` - Get user details
- `PUT /api/admin/users/{id}` - Update user
- `DELETE /api/admin/users/{id}` - Delete user

### And many more...

See the full API specification in the project documentation.

## Key Features

### 🔒 Security
- JWT token-based authentication
- Automatic token refresh
- Protected routes
- Input validation with Zod
- XSS protection
- CSRF protection

### 📱 Responsive Design
- Mobile-first approach
- Responsive layouts for all screen sizes
- Touch-friendly interface
- Optimized for tablets and desktops

### ⚡ Performance
- Code splitting with dynamic imports
- Image optimization
- Lazy loading for heavy components
- Memoization for expensive calculations
- Virtual scrolling for large data sets

### 🎨 UI/UX
- Modern, clean design
- Consistent color scheme and typography
- Dark/light mode support
- Accessible components with proper ARIA labels
- Loading states and error handling
- Toast notifications

### 🔧 Developer Experience
- TypeScript for type safety
- ESLint and Prettier for code quality
- Hot reloading in development
- Comprehensive error handling
- Detailed logging

## Customization

### Theming
The application uses CSS variables for theming. You can customize colors, fonts, and other design tokens in `src/app/globals.css`.

### Adding New Pages
1. Create a new page component in the appropriate directory under `src/app/(dashboard)/`
2. Add the route to the sidebar navigation in `src/components/layout/Sidebar.tsx`
3. Create any necessary API hooks in `src/hooks/`

### Adding New API Endpoints
1. Add the endpoint to the appropriate API module in `src/lib/api.ts`
2. Create a custom hook in `src/hooks/` for data fetching
3. Add TypeScript types in `src/types/`

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy

### Other Platforms
The application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@example.com or create an issue in the repository.