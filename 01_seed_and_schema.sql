-- ==========================================
-- 1. SETUP PUBLIC SCHEMA TABLES
-- ==========================================

-- Table: public.users (Extends auth.users)
CREATE TABLE IF NOT EXISTS public.users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT,
    role TEXT DEFAULT 'customer' CHECK (role IN ('customer', 'admin', 'manager')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table: public.products
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    brand TEXT,
    price NUMERIC NOT NULL DEFAULT 0 CHECK (price >= 0),
    stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
    icon TEXT, -- Storing icon name for the dashboard
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table: public.sales
CREATE TABLE IF NOT EXISTS public.sales (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.users(id) ON DELETE SET NULL, -- Customer who bought it (if any)
    order_number TEXT UNIQUE NOT NULL, -- e.g., #202523
    total_amount NUMERIC NOT NULL DEFAULT 0,
    payment_method TEXT,
    status TEXT DEFAULT 'In Progress' CHECK (status IN ('In Progress', 'Complete', 'Cancelled')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table: public.sale_items
CREATE TABLE IF NOT EXISTS public.sale_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sale_id UUID REFERENCES public.sales(id) ON DELETE CASCADE,
    product_id UUID REFERENCES public.products(id) ON DELETE RESTRICT,
    quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
    unit_price NUMERIC NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==========================================
-- 2. SETUP ROW LEVEL SECURITY (RLS)
-- ==========================================

-- Enable RLS on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sales ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sale_items ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.users
    WHERE id = auth.uid() AND role = 'admin'
  );
$$;

-- users: Admins can see all, users can only see themselves
CREATE POLICY "Users can view own profile" ON public.users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Admins can view all users" ON public.users FOR SELECT USING (public.is_admin());

-- products: Everyone can read
CREATE POLICY "Anyone can view products" ON public.products FOR SELECT USING (true);

-- sales/sale_items: Admins can see all
CREATE POLICY "Admins can view all sales" ON public.sales FOR SELECT USING (public.is_admin());
CREATE POLICY "Admins can view all sale_items" ON public.sale_items FOR SELECT USING (public.is_admin());


-- ==========================================
-- 3. AUTOMATIC SYNC: auth.users -> public.users
-- ==========================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, full_name, role)
  VALUES (
    new.id, 
    new.raw_user_meta_data->>'full_name',
    COALESCE(new.raw_user_meta_data->>'role', 'customer') -- Default customer unless specified
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger whenever a user signs up
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();


-- ==========================================
-- 4. SEED ADMIN USER (BYPASS EMAIL VERIFICATION)
-- ==========================================
-- We will insert 'admin@ecomora.com' with password 'AdminSecure123!'
-- Note: Supabase uses pgcrypto for password hashing in auth.users

DO $$
DECLARE
  new_admin_id UUID := gen_random_uuid();
BEGIN
  IF NOT EXISTS (SELECT 1 FROM auth.users WHERE email = 'admin@ecomora.com') THEN
    -- 1. Insert into auth.users (This automatically creates verified email state)
    INSERT INTO auth.users (
      id, 
      instance_id, 
      email, 
      encrypted_password, 
      email_confirmed_at, 
      raw_app_meta_data, 
      raw_user_meta_data, 
      aud, 
      role,
      created_at,
      updated_at,
      confirmation_token,
      recovery_token,
      email_change_token_new,
      email_change
    ) VALUES (
      new_admin_id, 
      '00000000-0000-0000-0000-000000000000', -- Default instance UUID
      'admin@ecomora.com', 
      crypt('AdminSecure123!', gen_salt('bf')), -- secure hash
      NOW(), -- confirms email immediately
      '{"provider":"email","providers":["email"]}',
      '{"full_name":"Super Admin", "role":"admin"}',
      'authenticated',
      'authenticated',
      NOW(),
      NOW(),
      '',
      '',
      '',
      ''
    );
  END IF;
END $$;


-- ==========================================
-- 5. SEED DUMMY PRODUCTS & SALES (For testing UI)
-- ==========================================

-- Clean up first (optional)
-- TRUNCATE public.sale_items, public.sales, public.products CASCADE;

INSERT INTO public.products (name, brand, price, stock, icon) VALUES
('Airpods Pro Max', 'Apple', 1230.00, 150, 'Headphones'),
('Summer Clothes', 'Zara', 3112.00, 420, 'Shirt'),
('Apple Watch Series 10', 'Apple', 799.00, 10200, 'Watch')
ON CONFLICT DO NOTHING;

-- Insert dummy sales (assuming an admin is looking at overall sales)
DO $$
DECLARE
  prod1_id UUID;
  prod2_id UUID;
  sale1_id UUID := gen_random_uuid();
  sale2_id UUID := gen_random_uuid();
BEGIN
  SELECT id INTO prod1_id FROM public.products WHERE name = 'Airpods Pro Max' LIMIT 1;
  SELECT id INTO prod2_id FROM public.products WHERE name = 'Summer Clothes' LIMIT 1;

  IF prod1_id IS NOT NULL THEN
    INSERT INTO public.sales (id, order_number, total_amount, payment_method, status)
    VALUES (sale1_id, '#202523', 1230.00, 'Mastercard', 'In Progress') ON CONFLICT DO NOTHING;
    
    INSERT INTO public.sale_items (sale_id, product_id, quantity, unit_price)
    VALUES (sale1_id, prod1_id, 1, 1230.00) ON CONFLICT DO NOTHING;
  END IF;

  IF prod2_id IS NOT NULL THEN
    INSERT INTO public.sales (id, order_number, total_amount, payment_method, status)
    VALUES (sale2_id, '#202522', 3112.00, 'Paypal', 'Complete') ON CONFLICT DO NOTHING;
    
    INSERT INTO public.sale_items (sale_id, product_id, quantity, unit_price)
    VALUES (sale2_id, prod2_id, 1, 3112.00) ON CONFLICT DO NOTHING;
  END IF;

END $$;
