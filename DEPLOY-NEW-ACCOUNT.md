# Deploy on a NEW Supabase + Vercel account

Use this checklist when moving the portfolio to a new account.

## 0) Decide about GitHub

You currently push to: `MohamedAliAmean/protofolyo`

Options:
1. **Same GitHub repo** → only create new Supabase + new Vercel project (import same repo).
2. **New GitHub account/repo** → fork or create empty repo, push code, then connect that repo to Vercel.

---

## 1) Create Supabase project (new account)

1. Go to [https://supabase.com](https://supabase.com) → sign in with the **new** account.
2. **New project** → pick name, password, region → Create.
3. Wait until the project is ready.

### 1.1 Run database setup

1. Open **SQL Editor** → New query.
2. Paste and run the full file: `supabase/setup-full.sql`
3. Confirm success (no red errors).

### 1.2 Create Storage bucket

1. **Storage** → **New bucket**
2. Name: `portfolio`
3. Make it **Public**
4. Create bucket

### 1.3 Storage policies (upload from Admin)

In **Storage** → `portfolio` → Policies, add:

- **Public read** for all objects  
- **Authenticated upload/update** for admin uploads (profile images, gallery, CV)

Or run in SQL Editor:

```sql
-- Public read
create policy "Public read portfolio bucket"
on storage.objects for select
using (bucket_id = 'portfolio');

-- Admin upload/update/delete
create policy "Admin write portfolio bucket"
on storage.objects for all
using (bucket_id = 'portfolio' and auth.role() = 'authenticated')
with check (bucket_id = 'portfolio' and auth.role() = 'authenticated');
```

### 1.4 Create admin Auth user

1. **Authentication** → **Users** → **Add user**
2. Email + password (this is your `/admin/login` login)
3. Confirm email if required (or disable email confirm in Auth settings for simplicity)

### 1.5 Copy API keys

**Project Settings → API**

Copy:
- Project URL → `NEXT_PUBLIC_SUPABASE_URL`
- `anon` / `publishable` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `service_role` / `secret` key → `SUPABASE_SERVICE_ROLE_KEY`  
  (keep secret — never commit it)

Prefer the **legacy JWT keys** (`eyJ...`) if the new `sb_secret_...` key fails with `Unregistered API key`.

---

## 2) Seed portfolio content

After env vars are set locally or on Vercel:

1. Open: `https://YOUR-DOMAIN/api/seed` (GET)
2. Or call locally after updating `.env.local` and restarting `npm run dev`
3. This fills profile / experience / projects / skills if empty

Then log in to `/admin` and update:
- Profile + gallery images
- CV PDF
- Experience / Projects / Skills

---

## 3) Create Vercel project (new account)

1. Go to [https://vercel.com](https://vercel.com) → sign in with the **new** account.
2. **Add New… → Project**
3. Import the GitHub repo (`protofolyo` or the new one)
4. Framework: Next.js (auto)
5. **Environment Variables** → add for Production + Preview:

| Name | Value |
|------|--------|
| `NEXT_PUBLIC_SUPABASE_URL` | from Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | from Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | from Supabase |

6. Deploy
7. After deploy, open the site → `/api/seed` once → then `/admin/login`

---

## 4) Local `.env.local` (for development)

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_or_publishable_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_or_secret_key
```

Restart `npm run dev` after changing env.

---

## 5) Quick verification

- [ ] Homepage loads
- [ ] `/api/seed` returns success
- [ ] `/admin/login` works with the Auth user
- [ ] Upload gallery images + CV
- [ ] Visit homepage → visitor appears in Admin → Visitors
- [ ] Chat widget sends a message → Admin → Messages

---

## Notes

- Visits/chat use **Supabase**, not Redis/Upstash (ignore old Upstash vars).
- Old Vercel/Supabase projects can stay or be deleted — they are separate.
- If you want, I can next:
  1. help push to a **new GitHub remote**, or
  2. walk with you step-by-step while you create Supabase/Vercel.
