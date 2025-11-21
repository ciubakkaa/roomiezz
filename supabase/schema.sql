-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Create a table for public profiles
create table profiles (
  id uuid references auth.users on delete cascade not null primary key,
  updated_at timestamp with time zone,
  full_name text,
  avatar_url text,
  age int,
  is_student boolean default false,
  university text,
  faculty text,
  bio text,
  housing_status text check (housing_status in ('with_place', 'without_place')),
  city text,
  search_radius int,
  budget_min int,
  budget_max int,
  currency text default 'EUR',
  interests text[], -- Added interests column
  
  constraint username_length check (char_length(full_name) >= 3)
);

-- Set up Row Level Security (RLS)
alter table profiles enable row level security;

create policy "Public profiles are viewable by everyone."
  on profiles for select
  using ( true );

create policy "Users can insert their own profile."
  on profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update own profile."
  on profiles for update
  using ( auth.uid() = id );

-- Lifestyle Preferences
create table lifestyle_preferences (
  user_id uuid references profiles(id) on delete cascade not null primary key,
  smoking text, -- 'smoker', 'non_smoker'
  smoking_preference text, -- 'ok', 'no'
  pets text, -- 'has_pets', 'no_pets'
  pets_preference text, -- 'ok', 'no'
  noise text, -- 'quiet', 'moderate', 'loud'
  guests text, -- 'rarely', 'sometimes', 'often'
  cleanliness text, -- 'low', 'medium', 'high'
  party text, -- 'never', 'sometimes', 'often'
  dealbreakers text[] -- array of keys that are dealbreakers
);

alter table lifestyle_preferences enable row level security;

create policy "Lifestyle preferences are viewable by everyone."
  on lifestyle_preferences for select
  using ( true );

create policy "Users can update own lifestyle preferences."
  on lifestyle_preferences for update
  using ( auth.uid() = user_id );
  
create policy "Users can insert own lifestyle preferences."
  on lifestyle_preferences for insert
  with check ( auth.uid() = user_id );

-- Listings
create table listings (
  id uuid default uuid_generate_v4() primary key,
  owner_id uuid references profiles(id) on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  city text not null,
  neighbourhood text,
  rent numeric not null,
  currency text default 'EUR',
  spots_total int default 1,
  spots_available int default 1,
  description text,
  amenities text[],
  rules jsonb,
  photos text[]
);

alter table listings enable row level security;

create policy "Listings are viewable by everyone."
  on listings for select
  using ( true );

create policy "Users can insert their own listings."
  on listings for insert
  with check ( auth.uid() = owner_id );

create policy "Users can update their own listings."
  on listings for update
  using ( auth.uid() = owner_id );

-- Matches
create table matches (
  id uuid default uuid_generate_v4() primary key,
  user1_id uuid references profiles(id) on delete cascade not null,
  user2_id uuid references profiles(id) on delete cascade not null,
  status text default 'matched', -- 'matched', 'rejected'
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table matches enable row level security;

create policy "Users can see their own matches."
  on matches for select
  using ( auth.uid() = user1_id or auth.uid() = user2_id );

-- Messages
create table messages (
  id uuid default uuid_generate_v4() primary key,
  match_id uuid references matches(id) on delete cascade not null,
  sender_id uuid references profiles(id) on delete cascade not null,
  content text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table messages enable row level security;

create policy "Users can see messages in their matches."
  on messages for select
  using ( exists ( select 1 from matches where id = match_id and (user1_id = auth.uid() or user2_id = auth.uid()) ) );

create policy "Users can insert messages in their matches."
  on messages for insert
  with check ( exists ( select 1 from matches where id = match_id and (user1_id = auth.uid() or user2_id = auth.uid()) ) );

-- Applications
create table applications (
  id uuid default uuid_generate_v4() primary key,
  listing_id uuid references listings(id) on delete cascade not null,
  applicant_id uuid references profiles(id) on delete cascade not null,
  status text default 'pending', -- 'pending', 'accepted', 'rejected'
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table applications enable row level security;

create policy "Users can see applications they sent or received."
  on applications for select
  using ( auth.uid() = applicant_id or exists ( select 1 from listings where id = listing_id and owner_id = auth.uid() ) );

create policy "Users can apply to listings."
  on applications for insert
  with check ( auth.uid() = applicant_id );

-- Storage Buckets
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('listing_images', 'listing_images', true)
on conflict (id) do nothing;

-- Storage Policies
create policy "Avatar images are publicly accessible."
  on storage.objects for select
  using ( bucket_id = 'avatars' );

create policy "Anyone can upload an avatar."
  on storage.objects for insert
  with check ( bucket_id = 'avatars' and auth.role() = 'authenticated' );
  
create policy "Anyone can update their own avatar."
  on storage.objects for update
  using ( bucket_id = 'avatars' and auth.uid() = owner )
  with check ( bucket_id = 'avatars' and auth.uid() = owner );

create policy "Listing images are publicly accessible."
  on storage.objects for select
  using ( bucket_id = 'listing_images' );

create policy "Anyone can upload a listing image."
  on storage.objects for insert
  with check ( bucket_id = 'listing_images' and auth.role() = 'authenticated' );

create policy "Anyone can update their own listing image."
  on storage.objects for update
  using ( bucket_id = 'listing_images' and auth.uid() = owner )
  with check ( bucket_id = 'listing_images' and auth.uid() = owner );
