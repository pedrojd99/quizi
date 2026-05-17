-- ============================================================
-- QUIZY · Schema completo de base de datos
-- ============================================================
-- Ejecuta este script en el SQL Editor de Supabase
-- (https://supabase.com/dashboard/project/_/sql)
--
-- Crea: 6 tablas, RLS habilitado en todas, políticas de acceso,
-- trigger para crear perfil automáticamente al registrarse.
-- ============================================================

-- ------------------------------------------------------------
-- 1. PROFILES · Datos extra del usuario más allá de email/auth
-- ------------------------------------------------------------
create table if not exists public.profiles (
    id uuid references auth.users on delete cascade primary key,
    display_name text,
    username text unique,
    avatar_url text,
    created_at timestamptz default now() not null,
    -- Gamificación
    streak_dias integer default 0 not null,
    ultima_actividad date,
    puntos_total integer default 0 not null,
    nivel_estudios text -- 'eso', 'bachillerato', 'universidad', etc.
);

-- ------------------------------------------------------------
-- 2. PROYECTOS · Los tests/proyectos del usuario
-- ------------------------------------------------------------
create table if not exists public.proyectos (
    id uuid default gen_random_uuid() primary key,
    user_id uuid references auth.users on delete cascade not null,
    nombre text not null,
    asignatura text,
    nivel text,
    idioma text default 'es',
    fecha timestamptz default now() not null,
    preguntas jsonb not null,
    fragmentos jsonb,
    publico boolean default false not null,
    plays integer default 0 not null
);

create index if not exists idx_proyectos_user on public.proyectos(user_id);
create index if not exists idx_proyectos_publico on public.proyectos(publico) where publico = true;

-- ------------------------------------------------------------
-- 3. INTENTOS · Cada vez que se hace un test, se guarda aquí
-- ------------------------------------------------------------
create table if not exists public.intentos (
    id uuid default gen_random_uuid() primary key,
    user_id uuid references auth.users on delete cascade not null,
    proyecto_id uuid references public.proyectos on delete cascade not null,
    porcentaje integer not null check (porcentaje >= 0 and porcentaje <= 100),
    aciertos integer not null,
    fallos integer not null,
    total integer not null,
    tiempo_segundos integer,
    fecha timestamptz default now() not null
);

create index if not exists idx_intentos_user on public.intentos(user_id);
create index if not exists idx_intentos_proyecto on public.intentos(proyecto_id);

-- ------------------------------------------------------------
-- 4. ERRORES · Preguntas que el usuario falló (para "repasar")
-- ------------------------------------------------------------
create table if not exists public.errores (
    id uuid default gen_random_uuid() primary key,
    user_id uuid references auth.users on delete cascade not null,
    proyecto_id uuid references public.proyectos on delete cascade not null,
    pregunta_id text not null,
    fecha timestamptz default now() not null,
    unique (user_id, proyecto_id, pregunta_id)
);

-- ------------------------------------------------------------
-- 5. CLASES · Grupos sociales (28 personas tipo aula)
-- ------------------------------------------------------------
create table if not exists public.clases (
    id uuid default gen_random_uuid() primary key,
    codigo text unique not null check (length(codigo) = 6), -- 6 letras tipo "ABCDEF"
    nombre text not null,
    anfitrion_id uuid references auth.users on delete cascade not null,
    asignatura text,
    centro text,
    created_at timestamptz default now() not null
);

create index if not exists idx_clases_codigo on public.clases(codigo);

-- ------------------------------------------------------------
-- 6. MIEMBROS_CLASE · Quién está en qué clase
-- ------------------------------------------------------------
create table if not exists public.miembros_clase (
    clase_id uuid references public.clases on delete cascade not null,
    user_id uuid references auth.users on delete cascade not null,
    rol text default 'miembro' not null check (rol in ('miembro', 'anfitrion')),
    joined_at timestamptz default now() not null,
    primary key (clase_id, user_id)
);

-- ============================================================
-- RLS · ROW LEVEL SECURITY
-- ============================================================
-- Sin RLS la API anon expondría datos. Con RLS, cada usuario
-- solo ve lo suyo (o lo público).
-- ============================================================

alter table public.profiles enable row level security;
alter table public.proyectos enable row level security;
alter table public.intentos enable row level security;
alter table public.errores enable row level security;
alter table public.clases enable row level security;
alter table public.miembros_clase enable row level security;

-- profiles: lectura pública, escritura propia
create policy "Perfiles visibles por todos" on public.profiles
    for select using (true);
create policy "Usuario edita su propio perfil" on public.profiles
    for update using (auth.uid() = id);
create policy "Usuario crea su perfil" on public.profiles
    for insert with check (auth.uid() = id);

-- proyectos: propios + públicos visibles, solo propios editables
create policy "Usuario ve sus proyectos" on public.proyectos
    for select using (auth.uid() = user_id);
create policy "Todos ven proyectos publicos" on public.proyectos
    for select using (publico = true);
create policy "Usuario crea sus proyectos" on public.proyectos
    for insert with check (auth.uid() = user_id);
create policy "Usuario edita sus proyectos" on public.proyectos
    for update using (auth.uid() = user_id);
create policy "Usuario borra sus proyectos" on public.proyectos
    for delete using (auth.uid() = user_id);

-- intentos: solo los propios
create policy "Usuario ve sus intentos" on public.intentos
    for select using (auth.uid() = user_id);
create policy "Usuario crea sus intentos" on public.intentos
    for insert with check (auth.uid() = user_id);

-- errores: solo los propios
create policy "Usuario ve sus errores" on public.errores
    for select using (auth.uid() = user_id);
create policy "Usuario crea sus errores" on public.errores
    for insert with check (auth.uid() = user_id);
create policy "Usuario borra sus errores" on public.errores
    for delete using (auth.uid() = user_id);

-- clases: cualquiera puede buscar por código (para unirse), los miembros ven detalles
create policy "Cualquiera busca clase por codigo" on public.clases
    for select using (true);
create policy "Usuarios autenticados crean clases" on public.clases
    for insert with check (auth.uid() = anfitrion_id);
create policy "Anfitrion edita su clase" on public.clases
    for update using (auth.uid() = anfitrion_id);
create policy "Anfitrion borra su clase" on public.clases
    for delete using (auth.uid() = anfitrion_id);

-- miembros_clase: miembros de la misma clase se ven entre sí
create policy "Miembros se ven entre ellos" on public.miembros_clase
    for select using (
        clase_id in (
            select clase_id from public.miembros_clase where user_id = auth.uid()
        )
    );
create policy "Usuario se une a clase" on public.miembros_clase
    for insert with check (auth.uid() = user_id);
create policy "Usuario sale de clase" on public.miembros_clase
    for delete using (auth.uid() = user_id);

-- ============================================================
-- TRIGGER · Crear perfil automáticamente al registrarse
-- ============================================================
create or replace function public.handle_new_user()
returns trigger as $$
begin
    insert into public.profiles (id, display_name)
    values (
        new.id,
        coalesce(
            new.raw_user_meta_data->>'display_name',
            split_part(new.email, '@', 1)
        )
    );
    return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
    after insert on auth.users
    for each row execute function public.handle_new_user();

-- ============================================================
-- VISTA · Ranking de clase (para Liga social)
-- ============================================================
create or replace view public.ranking_clase as
select
    mc.clase_id,
    mc.user_id,
    p.display_name,
    p.avatar_url,
    coalesce(sum(i.aciertos), 0) as puntos_totales,
    count(distinct i.id) as tests_hechos,
    coalesce(avg(i.porcentaje), 0)::integer as media_porcentaje
from public.miembros_clase mc
left join public.profiles p on p.id = mc.user_id
left join public.intentos i on i.user_id = mc.user_id
    and i.fecha > now() - interval '7 days'  -- liga semanal
group by mc.clase_id, mc.user_id, p.display_name, p.avatar_url
order by puntos_totales desc;

-- ============================================================
-- FIN · Ejecutar todo este script desde SQL Editor de Supabase
-- ============================================================
