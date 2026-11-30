create table if not exists public.farmer_profiles (
    user_id uuid primary key references auth.users (id) on delete cascade,
    phone text not null,
    email text default '',             -- ✅ Email column added
    full_name text not null,
    village text default '',
    district text not null,
    state text not null,
    country text not null,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

-- ✅ अगर पुरानी table है, तो नए columns जोड़ें (safe)
alter table public.farmer_profiles
    add column if not exists village text default '';

alter table public.farmer_profiles
    add column if not exists email text default '';

-- ============================================
-- Row Level Security
-- ============================================
alter table public.farmer_profiles enable row level security;

-- SELECT policy
drop policy if exists "Farmers can read their own profile" on public.farmer_profiles;
create policy "Farmers can read their own profile"
    on public.farmer_profiles for select
    to authenticated
    using ((select auth.uid()) = user_id);

-- INSERT policy
drop policy if exists "Farmers can create their own profile" on public.farmer_profiles;
create policy "Farmers can create their own profile"
    on public.farmer_profiles for insert
    to authenticated
    with check ((select auth.uid()) = user_id);

-- UPDATE policy
drop policy if exists "Farmers can update their own profile" on public.farmer_profiles;
create policy "Farmers can update their own profile"
    on public.farmer_profiles for update
    to authenticated
    using ((select auth.uid()) = user_id)
    with check ((select auth.uid()) = user_id);

-- ============================================
-- Permissions
-- ============================================
grant select, insert, update on public.farmer_profiles to authenticated;

-- Create a profile row as soon as an account is registered, including when
-- email confirmation means the browser does not yet have an authenticated session.
create or replace function public.create_farmer_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    insert into public.farmer_profiles (
        user_id, phone, email, full_name, district, state, country
    )
    values (
        new.id,
        coalesce(new.raw_user_meta_data ->> 'phone', ''),
        coalesce(new.email, ''),
        coalesce(new.raw_user_meta_data ->> 'full_name', ''),
        coalesce(new.raw_user_meta_data ->> 'district', ''),
        coalesce(new.raw_user_meta_data ->> 'state', ''),
        coalesce(new.raw_user_meta_data ->> 'country', 'India')
    )
    on conflict (user_id) do nothing;
    return new;
end;
$$;

drop trigger if exists on_auth_user_created_farmer_profile on auth.users;
create trigger on_auth_user_created_farmer_profile
    after insert on auth.users
    for each row execute function public.create_farmer_profile_for_new_user();

-- ============================================
-- Auto-update updated_at timestamp
-- ============================================
create or replace function public.set_farmer_profile_updated_at()
returns trigger
language plpgsql
as $$
begin
    new.updated_at = now();
    return new;
end;
$$;

drop trigger if exists farmer_profiles_updated_at on public.farmer_profiles;
create trigger farmer_profiles_updated_at
    before update on public.farmer_profiles
    for each row execute function public.set_farmer_profile_updated_at();

-- ============================================
-- 2. FARMER CROPS TABLE (मेरी फसलें)
-- ============================================
create table if not exists public.farmer_crops (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users (id) on delete cascade,
    name text not null,
    area text not null default '0',
    sowing text,
    harvest text,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

alter table public.farmer_crops enable row level security;

drop policy if exists "Farmers can manage own crops" on public.farmer_crops;
create policy "Farmers can manage own crops"
    on public.farmer_crops for all
    to authenticated
    using ((select auth.uid()) = user_id)
    with check ((select auth.uid()) = user_id);

grant all on public.farmer_crops to authenticated;

-- ============================================
-- 3. FARMER TRANSACTIONS TABLE (खर्चे व आमदनी)
-- ============================================
create table if not exists public.farmer_transactions (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users (id) on delete cascade,
    type text not null check (type in ('expense', 'income')),
    category text not null,
    amount numeric not null default 0,
    description text default '',
    date text,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

alter table public.farmer_transactions enable row level security;

drop policy if exists "Farmers can manage own transactions" on public.farmer_transactions;
create policy "Farmers can manage own transactions"
    on public.farmer_transactions for all
    to authenticated
    using ((select auth.uid()) = user_id)
    with check ((select auth.uid()) = user_id);

grant all on public.farmer_transactions to authenticated;


-- Replace each user's synced list atomically so a failed insert cannot leave
-- their previous cloud data deleted.
create or replace function public.sync_farmer_crops(p_items jsonb)
returns void
language plpgsql
security invoker
set search_path = ''
as $$
declare
    v_user_id uuid := auth.uid();
    v_items jsonb := coalesce(p_items, '[]'::jsonb);
begin
    if v_user_id is null then
        raise exception 'Authentication required';
    end if;
    if jsonb_typeof(v_items) <> 'array' then
        raise exception 'Crop data must be an array';
    end if;

    delete from public.farmer_crops where user_id = v_user_id;
    insert into public.farmer_crops (user_id, name, area, sowing, harvest)
    select
        v_user_id,
        btrim(item ->> 'name'),
        coalesce(item ->> 'area', '0'),
        nullif(item ->> 'sowing', ''),
        nullif(item ->> 'harvest', '')
    from jsonb_array_elements(v_items) as rows(item)
    where nullif(btrim(item ->> 'name'), '') is not null;
end;
$$;

create or replace function public.sync_farmer_transactions(p_items jsonb)
returns void
language plpgsql
security invoker
set search_path = ''
as $$
declare
    v_user_id uuid := auth.uid();
    v_items jsonb := coalesce(p_items, '[]'::jsonb);
begin
    if v_user_id is null then
        raise exception 'Authentication required';
    end if;
    if jsonb_typeof(v_items) <> 'array' then
        raise exception 'Transaction data must be an array';
    end if;

    delete from public.farmer_transactions where user_id = v_user_id;
    insert into public.farmer_transactions (user_id, type, category, amount, description, date)
    select
        v_user_id,
        coalesce(item ->> 'type', 'expense'),
        coalesce(nullif(item ->> 'category', ''), 'General'),
        coalesce(nullif(item ->> 'amount', '')::numeric, 0),
        coalesce(item ->> 'description', ''),
        nullif(item ->> 'date', '')
    from jsonb_array_elements(v_items) as rows(item);
end;
$$;

grant execute on function public.sync_farmer_crops(jsonb) to authenticated;
grant execute on function public.sync_farmer_transactions(jsonb) to authenticated;
