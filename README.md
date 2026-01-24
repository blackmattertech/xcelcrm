# Xcel PFP CRM

A role-based CRM Web Application with PWA support, built with React, Vite, Tailwind CSS, and Supabase.

## Features

- 🔐 Role-based access control (RBAC)
- 📱 Progressive Web App (PWA) support
- 🔔 Real-time notifications
- 📊 Role-specific dashboards
- 👥 Team management
- 📋 Lead management
- 🎨 Modern, responsive UI

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **State**: React Context
- **Backend**: Supabase
- **Auth**: Supabase Auth
- **Database**: Supabase Postgres
- **PWA**: Service Worker + Manifest

## User Roles

1. Super Admin
2. Admin
3. Social Media Manager
4. Telecaller
5. Sales Manager
6. Accounts

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account and project

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the root directory:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Run database migrations:
   Apply migrations from `supabase/migrations/` using Supabase MCP or CLI

5. Start development server:
   ```bash
   npm run dev
   ```

6. Build for production:
   ```bash
   npm run build
   ```

## Project Structure

```
/crm-app
 ├── public/
 ├── src/
 │    ├── assets/
 │    ├── components/
 │    ├── pages/
 │    │    ├── auth/
 │    │    ├── dashboard/
 │    │    ├── company/
 │    │    ├── team/
 │    │    └── leads/
 │    ├── context/
 │    ├── routes/
 │    ├── services/
 │    └── utils/
 ├── supabase/
 │    └── migrations/
 ├── figma-ui/
 └── README.md
```

## Development Order

1. ✅ Database schema + RLS
2. ✅ Auth + Login page
3. ✅ Role guards & routing
4. ✅ Base layout
5. ✅ Admin flows
6. ✅ Notifications
7. ✅ Optimization

## Important Notes

### Notification Sound
The notification sound is currently using a base64-encoded beep. To use a custom sound:
1. Replace the sound logic in `src/components/notifications/NotificationBanner.jsx`
2. Or add a sound file to `public/sounds/notification.mp3` and update the import

### Storage Buckets
You must create these storage buckets in Supabase:
- `company-assets` (for company logos)
- `user-assets` (for user avatars)

See `SETUP.md` for detailed instructions.

### First User Creation
Since there's no public signup, the first Super Admin user must be created manually via Supabase Dashboard. See `SETUP.md` for instructions.

## License

Private - All rights reserved
# xcelcrm
