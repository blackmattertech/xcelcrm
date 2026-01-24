-- Fix: Allow users to insert their own profile (for first-time setup)
-- This policy must come BEFORE the admin policy to take precedence

-- Drop existing admin-only insert policy if it exists
DROP POLICY IF EXISTS "Admins can insert profiles" ON profiles;

-- Allow users to insert their own profile
CREATE POLICY "Users can insert their own profile"
    ON profiles FOR INSERT
    WITH CHECK (id = auth.uid());

-- Admins can insert profiles for other users
CREATE POLICY "Admins can insert profiles"
    ON profiles FOR INSERT
    WITH CHECK (
        has_role(auth.uid(), 'super_admin', NULL)
        OR has_role(auth.uid(), 'admin', company_id)
    );
