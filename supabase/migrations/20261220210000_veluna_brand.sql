-- Rebranding aprovado em 20/12/2026: a marca própria passa a ser Veluna.
-- Atualiza catálogos existentes; instalações novas já nascem pelo seed.
update public.products
set details = jsonb_set(details, '{brand}', '"Veluna"'::jsonb)
where details->>'brand' in ('Fany Lab', 'Fanny Lab');
