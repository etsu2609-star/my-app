-- 同じセラピストの有効な予約（確認待ち・確定）の時間帯が重ならないようにする。
-- アプリ側（/api/appointments）でも重複確認しているが、同時リクエストの競合は DB でしか防げない。
--
-- 適用前に、既存データに重なりがないか確認すること（あると制約の追加に失敗する）:
--   select a.id, b.id
--   from appointments a join appointments b
--     on a.employee_id = b.employee_id and a.id < b.id
--    and tstzrange(a.starts_at, a.ends_at, '[)') && tstzrange(b.starts_at, b.ends_at, '[)')
--   where a.status in ('pending','confirmed') and b.status in ('pending','confirmed');

create extension if not exists btree_gist;

alter table public.appointments
  add constraint appointments_no_overlap
  exclude using gist (
    employee_id with =,
    tstzrange(starts_at, ends_at, '[)') with &&
  )
  where (status in ('pending', 'confirmed'));
