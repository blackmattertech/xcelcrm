-- Enable Row Level Security on all tables
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE lead_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

-- Helper function to check user role
CREATE OR REPLACE FUNCTION has_role(user_id UUID, role_name TEXT, company_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1
        FROM user_roles ur
        JOIN roles r ON ur.role_id = r.id
        WHERE ur.user_id = has_role.user_id
        AND r.name = role_name
        AND (has_role.company_id IS NULL OR ur.company_id = has_role.company_id)
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Helper function to get user's company
CREATE OR REPLACE FUNCTION get_user_company(user_id UUID)
RETURNS UUID AS $$
BEGIN
    RETURN (SELECT company_id FROM profiles WHERE id = user_id);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Companies policies
CREATE POLICY "Super Admin and Admin can view all companies"
    ON companies FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM user_roles ur
            JOIN roles r ON ur.role_id = r.id
            WHERE ur.user_id = auth.uid()
            AND r.name IN ('super_admin', 'admin')
        )
    );

CREATE POLICY "Super Admin and Admin can insert companies"
    ON companies FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM user_roles ur
            JOIN roles r ON ur.role_id = r.id
            WHERE ur.user_id = auth.uid()
            AND r.name IN ('super_admin', 'admin')
        )
    );

CREATE POLICY "Super Admin and Admin can update companies"
    ON companies FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM user_roles ur
            JOIN roles r ON ur.role_id = r.id
            WHERE ur.user_id = auth.uid()
            AND r.name IN ('super_admin', 'admin')
        )
    );

-- Profiles policies
CREATE POLICY "Users can view their own profile"
    ON profiles FOR SELECT
    USING (id = auth.uid());

CREATE POLICY "Admins can view all profiles in their company"
    ON profiles FOR SELECT
    USING (
        company_id = get_user_company(auth.uid())
        AND (
            has_role(auth.uid(), 'super_admin', NULL)
            OR has_role(auth.uid(), 'admin', company_id)
        )
    );

CREATE POLICY "Users can update their own profile"
    ON profiles FOR UPDATE
    USING (id = auth.uid());

CREATE POLICY "Admins can update profiles in their company"
    ON profiles FOR UPDATE
    USING (
        company_id = get_user_company(auth.uid())
        AND (
            has_role(auth.uid(), 'super_admin', NULL)
            OR has_role(auth.uid(), 'admin', company_id)
        )
    );

-- Allow users to insert their own profile (for first-time setup)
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

-- Roles policies
CREATE POLICY "All authenticated users can view roles"
    ON roles FOR SELECT
    USING (auth.role() = 'authenticated');

-- User roles policies
CREATE POLICY "Users can view their own roles"
    ON user_roles FOR SELECT
    USING (user_id = auth.uid());

CREATE POLICY "Admins can view all user roles in their company"
    ON user_roles FOR SELECT
    USING (
        company_id = get_user_company(auth.uid())
        AND (
            has_role(auth.uid(), 'super_admin', NULL)
            OR has_role(auth.uid(), 'admin', company_id)
        )
    );

CREATE POLICY "Admins can manage user roles"
    ON user_roles FOR ALL
    USING (
        has_role(auth.uid(), 'super_admin', NULL)
        OR (
            has_role(auth.uid(), 'admin', company_id)
            AND company_id = get_user_company(auth.uid())
        )
    );

-- Lead sources policies
CREATE POLICY "Users can view lead sources in their company"
    ON lead_sources FOR SELECT
    USING (
        company_id = get_user_company(auth.uid())
    );

CREATE POLICY "Admins can manage lead sources"
    ON lead_sources FOR ALL
    USING (
        company_id = get_user_company(auth.uid())
        AND (
            has_role(auth.uid(), 'super_admin', NULL)
            OR has_role(auth.uid(), 'admin', company_id)
        )
    );

-- Leads policies
CREATE POLICY "Users can view leads in their company"
    ON leads FOR SELECT
    USING (
        company_id = get_user_company(auth.uid())
    );

CREATE POLICY "Users can view their own leads"
    ON leads FOR SELECT
    USING (
        owner_id = auth.uid()
        OR company_id = get_user_company(auth.uid())
    );

CREATE POLICY "Sales roles can insert leads"
    ON leads FOR INSERT
    WITH CHECK (
        company_id = get_user_company(auth.uid())
        AND (
            has_role(auth.uid(), 'super_admin', NULL)
            OR has_role(auth.uid(), 'admin', company_id)
            OR has_role(auth.uid(), 'sales_manager', company_id)
            OR has_role(auth.uid(), 'telecaller', company_id)
        )
    );

CREATE POLICY "Sales roles can update leads"
    ON leads FOR UPDATE
    USING (
        company_id = get_user_company(auth.uid())
        AND (
            owner_id = auth.uid()
            OR has_role(auth.uid(), 'super_admin', NULL)
            OR has_role(auth.uid(), 'admin', company_id)
            OR has_role(auth.uid(), 'sales_manager', company_id)
        )
    );

-- Notifications policies
CREATE POLICY "Users can view their own notifications"
    ON notifications FOR SELECT
    USING (user_id = auth.uid());

CREATE POLICY "Users can update their own notifications"
    ON notifications FOR UPDATE
    USING (user_id = auth.uid());

CREATE POLICY "System can insert notifications"
    ON notifications FOR INSERT
    WITH CHECK (true);

-- Activity logs policies
CREATE POLICY "Users can view activity logs in their company"
    ON activity_logs FOR SELECT
    USING (
        company_id = get_user_company(auth.uid())
        AND (
            has_role(auth.uid(), 'super_admin', NULL)
            OR has_role(auth.uid(), 'admin', company_id)
        )
    );

CREATE POLICY "System can insert activity logs"
    ON activity_logs FOR INSERT
    WITH CHECK (true);
