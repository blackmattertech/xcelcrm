# Setup Guide

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Supabase account and project

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Supabase

### 2.1 Create Supabase Project

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Create a new project
3. Note down your project URL and anon key

### 2.2 Apply Database Migrations

Using Supabase MCP or CLI:

1. Navigate to SQL Editor in Supabase Dashboard
2. Run migrations in order:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_rls_policies.sql`

Or using Supabase CLI:
```bash
supabase db push
```

### 2.3 Create Storage Buckets

In Supabase Dashboard → Storage:

1. Create bucket: `company-assets`
   - Make it public
   - Enable RLS

2. Create bucket: `user-assets`
   - Make it public
   - Enable RLS

### 2.4 Set Up Storage Policies

Add these policies in Supabase SQL Editor:

```sql
-- Company assets policies
CREATE POLICY "Users can upload company logos"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'company-assets');

CREATE POLICY "Public can view company logos"
ON storage.objects FOR SELECT
USING (bucket_id = 'company-assets');

-- User assets policies
CREATE POLICY "Users can upload their avatars"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'user-assets' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Public can view user avatars"
ON storage.objects FOR SELECT
USING (bucket_id = 'user-assets');
```

## Step 3: Configure Environment Variables

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Update `.env` with your Supabase credentials:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

## Step 4: Create First User (Super Admin)

Since there's no public signup, create the first user via Supabase Dashboard:

1. Go to Authentication → Users
2. Click "Add User" → "Create new user"
3. Enter email and password
4. Note the user ID

5. In SQL Editor, run:
```sql
-- Insert profile
INSERT INTO profiles (id, email, full_name, is_first_login, is_active)
VALUES ('user-id-from-step-4', 'admin@example.com', 'Super Admin', true, true);

-- Assign Super Admin role
INSERT INTO user_roles (user_id, role_id)
SELECT 'user-id-from-step-4', id FROM roles WHERE name = 'super_admin';
```

## Step 5: Run Development Server

```bash
npm run dev
```

The app will open at `http://localhost:3000`

## Step 6: First Login Flow

1. Login with the Super Admin credentials
2. Complete Profile Setup
3. Complete Company Setup
4. You'll be redirected to Dashboard

## Step 7: Add Notification Sound (Optional)

1. Replace `src/assets/sounds/notification.mp3` with an actual sound file
2. Or update the notification sound logic in `NotificationBanner.jsx`

## Step 8: Add PWA Icons (Optional)

1. Replace `public/pwa-192x192.png` with your 192x192 icon
2. Replace `public/pwa-512x512.png` with your 512x512 icon
3. Generate icons using [PWA Builder](https://www.pwabuilder.com/imageGenerator)

## Production Build

```bash
npm run build
```

The built files will be in the `dist` folder.

## Troubleshooting

### RLS Policies Not Working
- Ensure migrations are applied correctly
- Check that user has proper roles assigned
- Verify company_id is set in profiles

### Storage Upload Fails
- Check bucket names match exactly
- Verify storage policies are set
- Ensure buckets are public

### Authentication Issues
- Verify Supabase URL and keys are correct
- Check browser console for errors
- Ensure email confirmation is disabled for development

## Next Steps

- Customize theme colors in Company Setup
- Add more lead sources
- Configure email templates (if needed)
- Set up production environment variables
