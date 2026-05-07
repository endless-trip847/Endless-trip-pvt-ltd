
CREATE TABLE public.packages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  destination text NOT NULL,
  region text NOT NULL DEFAULT 'domestic',
  category text DEFAULT 'family',
  days int NOT NULL,
  nights int NOT NULL,
  price int NOT NULL,
  rating numeric(2,1) DEFAULT 5.0,
  hero_image text NOT NULL,
  summary text,
  highlights text[] DEFAULT '{}',
  itinerary jsonb DEFAULT '[]'::jsonb,
  featured boolean DEFAULT false,
  bestseller boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Packages are public" ON public.packages FOR SELECT USING (true);

CREATE TABLE public.inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  destination text,
  travel_date date,
  budget text,
  travelers int,
  message text,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit inquiry" ON public.inquiries FOR INSERT WITH CHECK (true);

CREATE TABLE public.blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  excerpt text,
  body text,
  hero_image text,
  author text DEFAULT 'Endless Trips',
  published_at timestamptz DEFAULT now()
);
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Blog posts are public" ON public.blog_posts FOR SELECT USING (true);
