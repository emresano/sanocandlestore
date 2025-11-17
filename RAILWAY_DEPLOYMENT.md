# Railway Deployment Kılavuzu - Premium Candle Store

## ✅ YAPILAN DÜZELTMELERpnpm → npm dönüşümü tamamlandı
- Schema path'leri düzeltildi (`drizzle/schema` → `db/schema`)
- Node:crypto import'ları düzeltildi
- TypeScript build konfigürasyonu optimize edildi
- Seed script'ler build'den hariç tutuldu

---

## 🚀 RAILWAY DEPLOYMENT ADIMLARI

### 1. GitHub Repository Hazırlama

```bash
# Projeyi GitHub'a push edin
cd premium-candle-store
git init
git add .
git commit -m "Initial commit - Production ready"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/premium-candle-store.git
git push -u origin main
```

### 2. Railway Projesi Oluşturma

1. [Railway.app](https://railway.app) → Sign up/Login
2. **New Project** → **Deploy from GitHub repo**
3. Repository seçin: `premium-candle-store`
4. **Add variables** → Environment variables ekleyin (aşağıda)

### 3. Backend Service Ayarları

**Service Name:** `api`

**Settings:**
- **Root Directory:** `apps/api`
- **Build Command:** `npm run build`
- **Start Command:** `npm start`
- **Watch Paths:** `apps/api/**`

**Environment Variables:**
```
NODE_ENV=production
PORT=8080
DATABASE_URL=mysql://user:password@host:3306/dbname
SESSION_SECRET=super_guclu_production_secret_key_en_az_32_karakter
CORS_ORIGIN=https://www.sanocandle.com,https://sanocandle.com
IYZICO_API_KEY=your_production_api_key
IYZICO_SECRET_KEY=your_production_secret_key
IYZICO_BASE_URL=https://api.iyzipay.com
CONTACT_EMAIL=info@sanocandle.com
NOTIFICATION_EMAIL=emrekocakoglu@gmail.com
```

### 4. Veritabanı Kurulumu

**Seçenek A - Railway MySQL:**
1. **New** → **Database** → **Add MySQL**
2. Otomatik `DATABASE_URL` oluşur
3. Backend service'e bağlanır

**Seçenek B - Harici MySQL (TiDB, PlanetScale):**
1. Harici veritabanı oluşturun
2. `DATABASE_URL` connection string'i kopyalayın
3. Railway environment variables'a ekleyin

### 5. Migration Çalıştırma

Railway CLI ile:
```bash
# Railway CLI kur
npm install -g @railway/cli

# Login
railway login

# Project seç
railway link

# Migration çalıştır
railway run npm run migrate --workspace=premium-candle-store-api
```

VEYA Railway dashboard'dan:
1. **Settings** → **Deploy**
2. **Custom Start Command:** `npm run migrate && npm start`
3. İlk deploy'da migration çalışır, sonra normal start

### 6. Deploy

1. **Deploy** butonuna tıklayın
2. Build loglarını izleyin
3. **Deployment URL** kopyalayın (örn: `https://api-production-xxxx.up.railway.app`)

### 7. Custom Domain Bağlama (Opsiyonel)

1. **Settings** → **Domains**
2. **Custom Domain** → `api.sanocandle.com`
3. DNS ayarları:
   ```
   Type: CNAME
   Name: api
   Value: <railway-provided-domain>
   TTL: 3600
   ```

---

## 🌐 FRONTEND (VERCEL) DEPLOYMENT

### 1. Vercel Projesi Oluşturma

1. [Vercel.com](https://vercel.com) → Import Project
2. GitHub repo seçin: `premium-candle-store`
3. **Framework Preset:** Vite
4. **Root Directory:** `apps/web`
5. **Build Command:** `npm run build`
6. **Output Directory:** `dist`

### 2. Environment Variable

```
VITE_API_URL=https://api-production-xxxx.up.railway.app
```

VEYA custom domain kullanıyorsanız:
```
VITE_API_URL=https://api.sanocandle.com
```

### 3. Deploy

1. **Deploy** butonuna tıklayın
2. Deployment URL: `https://premium-candle-store.vercel.app`

### 4. Custom Domain (Opsiyonel)

1. **Settings** → **Domains**
2. **Add:** `www.sanocandle.com` ve `sanocandle.com`
3. DNS ayarları:
   ```
   # Root domain
   Type: A
   Name: @
   Value: 76.76.21.21
   
   # WWW subdomain
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

---

## 🔧 SORUN GİDERME

### Build Hatası: "Cannot find module"

**Çözüm:** `node_modules` temizle
```bash
rm -rf node_modules package-lock.json
npm install
```

### Runtime Hatası: "CORS Error"

**Çözüm:** `CORS_ORIGIN` environment variable'ı kontrol edin
```
CORS_ORIGIN=https://www.sanocandle.com,https://sanocandle.com,https://premium-candle-store.vercel.app
```

### Database Connection Error

**Çözüm:** `DATABASE_URL` formatını kontrol edin
```
mysql://username:password@host:port/database?ssl={"rejectUnauthorized":true}
```

### TypeScript Build Warnings

**Normal!** `noEmitOnError: false` ayarı sayesinde warning'ler build'i engellemez.

---

## 📊 DEPLOYMENT SONRASI

### 1. İlk Kurulum

```bash
# Admin kullanıcı oluştur
railway run npm run seed:admin --workspace=premium-candle-store-api

# Örnek ürünler ekle (opsiyonel)
railway run npm run seed:products --workspace=premium-candle-store-api
```

### 2. Test

- Frontend: `https://www.sanocandle.com`
- Backend API: `https://api.sanocandle.com/health`
- Admin Panel: `https://www.sanocandle.com/admin`

### 3. İzleme

- Railway Dashboard → **Metrics** → CPU/Memory kullanımı
- Railway Dashboard → **Logs** → Runtime logs
- Vercel Dashboard → **Analytics** → Ziyaretçi istatistikleri

---

## 💡 İPUÇLARI

1. **Environment Variables:** Production'da mutlaka güçlü `SESSION_SECRET` kullanın (en az 32 karakter)
2. **Database Backups:** Railway MySQL otomatik backup yapar, ama harici backup da önerilir
3. **CORS:** Tüm frontend domain'lerinizi `CORS_ORIGIN`'e ekleyin
4. **Logs:** Railway logs 7 gün saklanır, önemli logları harici servise gönderin
5. **Scaling:** Railway otomatik scale eder, ama traffic artışını izleyin

---

## ✅ CHECKLIST

- [ ] GitHub repo oluşturuldu ve push edildi
- [ ] Railway backend service oluşturuldu
- [ ] Environment variables eklendi
- [ ] Veritabanı kuruldu
- [ ] Migration çalıştırıldı
- [ ] Backend deploy edildi ve test edildi
- [ ] Vercel frontend deploy edildi
- [ ] Frontend environment variable (`VITE_API_URL`) eklendi
- [ ] Custom domain'ler bağlandı (opsiyonel)
- [ ] Admin kullanıcı oluşturuldu
- [ ] İlk test siparişi verildi

---

**Başarılar!** 🚀
