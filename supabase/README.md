# AtmacaLog — Supabase Auth & Tercih Senkronizasyonu Kurulumu

AtmacaLog statik (`output: 'static'`) kalırken **Google OAuth** ve **Şifresiz E-posta (Magic Link)** girişleri ile cihazlar arası tercih senkronizasyonu için **Supabase Auth + Postgres RLS** kullanır.

## 1. Supabase Projesi ve Tablo Kurulumu
1. [Supabase Dashboard](https://supabase.com/dashboard) üzerinden yeni bir proje oluştur (`eu-central-1` Frankfurt önerilir).
2. **SQL Editor** ekranında [`schema.sql`](./schema.sql) dosyasının tamamını çalıştır.

## 2. Giriş Yöntemlerini Etkinleştir
1. **Şifresiz E-posta (Magic Link):** Supabase'de **Authentication → Providers → Email** varsayılan olarak açıktır (ek anahtar gerekmez; **Email Templates → Magic Link** şablonunu dilediğin gibi Türkçeleştirebilirsin).
2. **Google OAuth:**
   - [Google Cloud Console](https://console.cloud.google.com/apis/credentials) → **OAuth 2.0 Client ID** (Web application) → Authorized redirect URI: `https://<PROJECT_REF>.supabase.co/auth/v1/callback`
   - Supabase → **Authentication → Providers → Google** içine Client ID & Secret gir.
3. **URL Configuration (Authentication → URL Configuration):**
   - **Site URL:** `https://atmacalog.com`
   - **Redirect URLs:**
     - `https://atmacalog.com/auth/callback`
     - `http://localhost:4321/auth/callback`
     - `http://127.0.0.1:4321/auth/callback`

## 3. Ortam Değişkenleri (`.env` & Cloudflare Pages)
Proje kökündeki `.env.example` dosyasını `.env` olarak kopyalayıp Supabase **Project Settings → API** bilgilerini gir:

```env
PUBLIC_SUPABASE_URL=https://<PROJECT_REF>.supabase.co
PUBLIC_SUPABASE_ANON_KEY=<SUPABASE_PUBLISHABLE_OR_ANON_KEY>
```

Canlı yayında aynı iki değişkeni **Cloudflare Pages → Settings → Environment Variables** alanına ekle.
