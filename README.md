# 🕯️ Premium Candle Store

Modern, full-stack e-ticaret platformu - Premium el yapımı mumlar için + **Dinamik İçerik Yönetimi**

## 🎯 Özellikler

### 🛍️ E-Ticaret
- ✅ Ürün yönetimi (çoklu dil desteği: TR/EN)
- ✅ Koleksiyon yönetimi
- ✅ Sepet sistemi
- ✅ Iyzipay ödeme entegrasyonu
- ✅ Sipariş yönetimi
- ✅ Responsive tasarım (mobil uyumlu)

### 🎨 **YENİ: Dinamik İçerik Yönetimi**
- ✅ **Sayfa Yönetimi:** Admin panelden sayfa oluşturma ve düzenleme
- ✅ **Blok Sistemi:** Hero, Metin, Görsel, Ürünler, Koleksiyonlar
- ✅ **Rich Text Editor:** Gelişmiş metin düzenleme (bold, italic, liste, link)
- ✅ **Tema Yönetimi:** Renk paletleri oluşturma ve yönetme
- ✅ **Medya Kütüphanesi:** Görsel yükleme ve yönetme
- ✅ **Çoklu Dil:** Her sayfa için TR/EN içerik desteği

### 🔐 Yetkilendirme
- ✅ Session-based authentication
- ✅ Admin paneli (rol bazlı erişim)
- ✅ Bcrypt password hashing

## 🚀 Hızlı Başlangıç

### Gereksinimler

- Node.js 20+
- npm (pnpm yerine npm kullanıyoruz)
- MySQL 8+

### Kurulum

```bash
# 1. Bağımlılıkları yükleyin
npm install

# 2. .env dosyasını oluşturun
cp .env.example .env
# .env dosyasını düzenleyin (DATABASE_URL, SESSION_SECRET, vb.)

# 3. Veritabanı migration
npm run migrate --workspace=premium-candle-store-api

# 4. Admin kullanıcısı oluşturun
npm run seed:admin --workspace=premium-candle-store-api

# 5. Örnek ürünler ekleyin (opsiyonel)
npm run seed:products --workspace=premium-candle-store-api
```

### Development

```bash
# Backend'i çalıştırın (Terminal 1)
npm run dev:api

# Frontend'i çalıştırın (Terminal 2)
npm run dev:web
```

- Frontend: http://localhost:5173
- Backend: http://localhost:4000
- Admin Panel: http://localhost:5173/admin (admin/admin123)

## 🎨 Admin Panel Kullanımı

### Giriş
1. `/admin` adresine gidin
2. Admin kullanıcı adı ve şifre ile giriş yapın (varsayılan: admin/admin123)

### Sayfa Yönetimi
1. Admin panel → **Sayfalar** sekmesi
2. **Yeni Sayfa** butonuna tıklayın
3. Sayfa bilgilerini doldurun:
   - **Slug (URL):** `about-us` (URL'de görünecek)
   - **Sayfa Adı (TR/EN):** Menülerde görünecek isim
   - **Durum:** Aktif/Pasif

4. **İçerik blokları ekleyin:**
   - **Hero:** Başlık, alt başlık, arka plan görseli/rengi, buton
   - **Metin:** Rich text editor ile içerik (başlık, paragraf, liste, link)
   - **Görsel:** Görsel URL, alt metin, açıklama
   - **Ürünler:** Öne çıkan ürünleri listele
   - **Koleksiyonlar:** Koleksiyonları göster

5. **Türkçe/İngilizce** sekmelerini kullanarak her dil için ayrı içerik girin
6. **Kaydet** butonuna tıklayın
7. Sayfa `/page/about-us` adresinde yayınlanır

### Tema Yönetimi
1. Admin panel → **Temalar** sekmesi
2. **Yeni Tema** butonuna tıklayın
3. Renk paletini düzenleyin:
   - Ana Renk (Primary)
   - İkincil Renk (Secondary)
   - Vurgu Rengi (Accent)
   - Arka Plan, Metin, Kenarlık renkleri
4. Renk seçici ile renkleri ayarlayın veya HEX kodu girin
5. **Önizleme** ile kontrol edin
6. **Kaydet** ve **Aktif Yap**

### Medya Kütüphanesi
1. Admin panel → **Medya** sekmesi
2. **Dosya Yükle** butonuna tıklayın
3. Görselleri seçin ve yükleyin
4. **URL Kopyala** ile görselleri sayfalarda kullanın

## 📦 Deployment

Detaylı deployment rehberi için: [docs/DEPLOYMENT_GUIDE.md](./docs/DEPLOYMENT_GUIDE.md)

**Önerilen Mimari:**
- Frontend: Vercel
- Backend: Railway veya Render
- Database: PlanetScale, Railway MySQL, veya AWS RDS

### Hızlı Deployment

**Frontend (Vercel):**
```bash
# Environment Variables
VITE_API_URL=https://api.yourdomain.com
```

**Backend (Railway/Render):**
```bash
# Environment Variables
NODE_ENV=production
PORT=8080
DATABASE_URL=mysql://...
SESSION_SECRET=...
CORS_ORIGIN=https://yourdomain.com
IYZICO_API_KEY=...
IYZICO_SECRET_KEY=...
```

**Migration (Production):**
```bash
npm run migrate --workspace=premium-candle-store-api
```

## 📚 API Endpoints

### Sayfalar
- `GET /api/pages` - Tüm sayfalar
- `GET /api/pages/:id` - Sayfa detayı
- `GET /api/pages/slug/:slug` - Slug ile sayfa
- `POST /api/pages` - Yeni sayfa (admin)
- `PUT /api/pages/:id` - Sayfa güncelle (admin)
- `DELETE /api/pages/:id` - Sayfa sil (admin)
- `POST /api/pages/:id/toggle` - Aktif/Pasif (admin)

### Temalar
- `GET /api/themes` - Tüm temalar
- `GET /api/themes/active` - Aktif tema
- `POST /api/themes` - Yeni tema (admin)
- `PUT /api/themes/:id` - Tema güncelle (admin)
- `DELETE /api/themes/:id` - Tema sil (admin)
- `POST /api/themes/:id/activate` - Temayı aktif yap (admin)

### Medya
- `GET /api/media` - Tüm dosyalar
- `POST /api/media/upload` - Dosya yükle (admin)
- `DELETE /api/media/:id` - Dosya sil (admin)

## 🛠️ Teknoloji Stack

**Frontend:**
- React 18
- TypeScript
- Vite
- TailwindCSS
- React Router
- Axios
- Zustand (state management)
- **React Quill** (rich text editor)
- **React Color** (color picker)

**Backend:**
- Node.js
- Express
- TypeScript
- Drizzle ORM
- MySQL
- Iyzipay SDK
- Nodemailer
- **Multer** (file upload)

## 📁 Proje Yapısı

```
premium-candle-store/
├── apps/
│   ├── api/                    # Backend (Express API)
│   │   ├── src/
│   │   │   ├── routes/        # API endpoints
│   │   │   ├── services/      # Business logic
│   │   │   ├── middleware/    # Auth, error handling
│   │   │   ├── scripts/       # Migration, seed scripts
│   │   │   └── server.ts      # Express app
│   │   ├── uploads/           # Yüklenen dosyalar
│   │   └── package.json
│   └── web/                    # Frontend (React)
│       ├── src/
│       │   ├── components/    # UI components
│       │   │   └── admin/     # Admin panel components
│       │   │       └── pages/ # Sayfa yönetimi components
│       │   ├── pages/         # Page components
│       │   ├── context/       # React contexts
│       │   └── lib/           # API client, utilities
│       ├── public/            # Static assets
│       └── package.json
├── drizzle/                    # Database schema
├── docs/                       # Documentation
├── .env.example               # Environment variables template
└── package.json               # Root workspace (npm workspaces)
```

## 🔐 Güvenlik

- Session-based authentication
- Bcrypt password hashing
- CORS protection
- SQL injection protection (Drizzle ORM)
- Environment variable management
- File upload validation (image only)
- Admin-only routes protection

## 📚 Dokümantasyon

- [Deployment Rehberi](./docs/DEPLOYMENT_GUIDE.md) - Production deployment adımları
- [Kullanım Kılavuzu](./docs/PREMIUM_CANDLE_STORE_USAGE_GUIDE.md) - Detaylı özellikler ve kullanım
- [pnpm → npm Geçiş](./PNPM_TO_NPM_MIGRATION_GUIDE.md) - Migration rehberi

## 🆕 Değişiklikler (v2.0)

- ✅ **pnpm → npm:** Workspace yönetimi npm'ye taşındı
- ✅ **Sayfa Yönetimi:** Dinamik sayfa oluşturma ve düzenleme
- ✅ **Blok Sistemi:** Modüler içerik blokları (Hero, Text, Image, Products, Collections)
- ✅ **Rich Text Editor:** React Quill entegrasyonu
- ✅ **Tema Yönetimi:** Renk paleti yönetimi
- ✅ **Medya Kütüphanesi:** Görsel yükleme ve yönetme
- ✅ **Railway/Render Desteği:** Production deployment için optimize edildi

## 📄 Lisans

Private - All rights reserved

## 👨‍💻 Geliştirici

Emre - Premium Candle Store

---

**Not:** Production deployment öncesi mutlaka [docs/DEPLOYMENT_GUIDE.md](./docs/DEPLOYMENT_GUIDE.md) dosyasını okuyun!
