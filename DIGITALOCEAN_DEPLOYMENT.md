# DigitalOcean App Platform Deployment Rehberi

## Premium Candle Store - Sıfır Uğraş Deployment

---

## 📋 **İÇİNDEKİLER**

1. [Gereksinimler](#gereksinimler)
2. [GitHub'a Yükleme](#githuba-yükleme)
3. [DigitalOcean Kurulumu](#digitalocean-kurulumu)
4. [Deployment](#deployment)
5. [Environment Variables](#environment-variables)
6. [Database Migration](#database-migration)
7. [Domain Bağlama](#domain-bağlama)
8. [Sorun Giderme](#sorun-giderme)

---

## 🎯 **GEREKSINIMLER**

### **1. GitHub Hesabı**
- Ücretsiz hesap yeterli
- [github.com](https://github.com) → Sign Up

### **2. DigitalOcean Hesabı**
- [digitalocean.com](https://digitalocean.com) → Sign Up
- **İlk kayıtta $200 ücretsiz kredi!** (60 gün geçerli)
- Kredi kartı gerekli (ama ilk 60 gün ücretsiz)

### **3. Proje Dosyaları**
- `premium-candle-store-v3-railway-ready.zip` (bu pakette mevcut)

---

## 📤 **GITHUB'A YÜKLEME**

### **Adım 1: Repository Oluşturun**

1. [github.com](https://github.com) → **New Repository**
2. Repository adı: `premium-candle-store`
3. **Private** seçin (önemli!)
4. **Create Repository** tıklayın

### **Adım 2: Projeyi Yükleyin**

**Terminal/Command Prompt'ta:**

```bash
# ZIP'i açın
unzip premium-candle-store-v3-railway-ready.zip
cd new-app-railway

# Git başlatın
git init
git add .
git commit -m "Initial commit"

# GitHub'a bağlayın (YOUR_USERNAME yerine kendi kullanıcı adınızı yazın)
git remote add origin https://github.com/YOUR_USERNAME/premium-candle-store.git
git branch -M main
git push -u origin main
```

**Not:** GitHub kullanıcı adınızı ve Personal Access Token'ınızı soracak.

**Personal Access Token Oluşturma:**
1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. **Generate new token (classic)**
3. **repo** checkbox'ını seçin
4. **Generate token**
5. Token'ı kopyalayın (bir daha gösterilmeyecek!)

---

## 🚀 **DIGITALOCEAN KURULUMU**

### **Adım 1: Hesap Oluşturun**

1. [digitalocean.com](https://digitalocean.com) → **Sign Up**
2. Email onaylayın
3. Kredi kartı ekleyin (ilk 60 gün ücretsiz)
4. **$200 ücretsiz kredi** otomatik eklenecek

### **Adım 2: App Platform'a Gidin**

1. DigitalOcean Dashboard → **Apps** (sol menü)
2. **Create App** butonuna tıklayın

### **Adım 3: GitHub Bağlayın**

1. **GitHub** seçin
2. **Authorize DigitalOcean** tıklayın
3. Repository seçin: `premium-candle-store`
4. Branch: `main`
5. **Next** tıklayın

---

## ⚙️ **DEPLOYMENT**

### **Adım 4: App Konfigürasyonu**

DigitalOcean otomatik olarak `.do/app.yaml` dosyasını okuyacak.

**Eğer otomatik algılamazsa:**

1. **Edit Plan** tıklayın
2. **Import from .do/app.yaml** seçin
3. **Next** tıklayın

### **Adım 5: Resources (Kaynaklar)**

Otomatik olarak 3 servis oluşacak:

| Servis | Tip | Maliyet |
|--------|-----|---------|
| **api** | Web Service | $5/ay |
| **web** | Static Site | $0 (ücretsiz) |
| **db** | MySQL Database | $15/ay |

**Toplam:** $20/ay (ilk 60 gün ücretsiz kredi ile)

**Not:** Development database seçili, production'a geçmek isterseniz daha pahalı.

### **Adım 6: Environment Variables**

**api** servisine tıklayın → **Environment Variables** → **Edit**

Ekleyin:

```
SESSION_SECRET=super_guclu_random_secret_123456789
IYZICO_API_KEY=your_iyzico_api_key
IYZICO_SECRET_KEY=your_iyzico_secret_key
```

**Not:** `DATABASE_URL` ve `CORS_ORIGIN` otomatik eklenir.

### **Adım 7: Deploy**

1. **Next** tıklayın
2. App adını kontrol edin: `premium-candle-store`
3. Region: **Frankfurt** (Türkiye'ye en yakın)
4. **Create Resources** tıklayın

**Deployment başladı!** ⏳

**Süre:** İlk deployment 5-10 dakika sürer.

---

## 🗄️ **DATABASE MIGRATION**

### **Adım 8: Database Oluşturun**

Deployment tamamlandıktan sonra:

1. **api** servisine tıklayın
2. **Console** sekmesine gidin
3. **Launch Console** tıklayın

Terminal açılacak, komutları çalıştırın:

```bash
# Root dizine gidin
cd /workspace

# Migration çalıştırın
npm run db:migrate

# Admin kullanıcısı oluşturun
npm run seed:admin

# Örnek ürünler ekleyin
npm run seed:products
```

**Tamamlandı!** ✅

---

## 🌐 **DOMAIN BAĞLAMA**

### **Adım 9: Custom Domain (Opsiyonel)**

**Varsayılan URL'ler:**
- Frontend: `https://premium-candle-store-xxxxx.ondigitalocean.app`
- Backend: `https://premium-candle-store-api-xxxxx.ondigitalocean.app`

**Kendi domain'inizi bağlamak için:**

#### **Frontend (web) için:**

1. **web** servisine tıklayın
2. **Settings** → **Domains**
3. **Add Domain** tıklayın
4. Domain girin: `sanocandle.com`
5. DNS kayıtlarını kopyalayın

**DNS Ayarları (Domain sağlayıcınızda):**

| Tip | Host | Value |
|-----|------|-------|
| **CNAME** | `www` | `premium-candle-store-xxxxx.ondigitalocean.app` |
| **A** | `@` | DigitalOcean IP adresi |

#### **Backend (api) için:**

1. **api** servisine tıklayın
2. **Settings** → **Domains**
3. **Add Domain** tıklayın
4. Domain girin: `api.sanocandle.com`
5. DNS kayıtlarını kopyalayın

**DNS Ayarları:**

| Tip | Host | Value |
|-----|------|-------|
| **CNAME** | `api` | `premium-candle-store-api-xxxxx.ondigitalocean.app` |

**SSL Sertifikası:** Otomatik eklenir (Let's Encrypt)

---

## 🔧 **ENVIRONMENT VARIABLES GÜNCELLEME**

### **Frontend URL'i Backend'e Ekleyin**

Custom domain bağladıysanız:

1. **api** servisine tıklayın
2. **Settings** → **Environment Variables**
3. `CORS_ORIGIN` değerini güncelleyin:
   ```
   CORS_ORIGIN=https://sanocandle.com,https://www.sanocandle.com
   ```
4. **Save** tıklayın
5. Otomatik redeploy olacak

### **Backend URL'i Frontend'e Ekleyin**

1. **web** servisine tıklayın
2. **Settings** → **Environment Variables**
3. `VITE_API_URL` değerini güncelleyin:
   ```
   VITE_API_URL=https://api.sanocandle.com
   ```
4. **Save** tıklayın
5. Otomatik redeploy olacak

---

## 🎉 **TEST EDIN**

### **Adım 10: Site Kontrolü**

1. Frontend URL'ini açın
2. Ana sayfa yükleniyor mu? ✅
3. Ürünler görünüyor mu? ✅
4. Sepete ekleme çalışıyor mu? ✅

### **Admin Panel Testi**

1. `https://sanocandle.com/admin` açın
2. Giriş yapın:
   - **Username:** `admin`
   - **Password:** `admin123` (değiştirin!)
3. Ürün ekleme/düzenleme test edin ✅

### **Ödeme Testi**

1. Sepete ürün ekleyin
2. Checkout'a gidin
3. Test kartı ile ödeme yapın
4. Sipariş oluştu mu? ✅

---

## 🐛 **SORUN GİDERME**

### **Sorun 1: "Application Error" Görüyorum**

**Çözüm:**
1. **api** servisine tıklayın
2. **Runtime Logs** sekmesine gidin
3. Hata mesajını okuyun

**Yaygın Hatalar:**
- `DATABASE_URL not found` → Environment variables ekleyin
- `Connection refused` → Database henüz hazır değil, 2 dakika bekleyin
- `Port already in use` → Otomatik düzelir, redeploy edin

### **Sorun 2: Database Bağlantı Hatası**

**Çözüm:**
1. **db** servisinin **Running** durumda olduğunu kontrol edin
2. **api** servisini **Restart** edin
3. Hala sorun varsa Console'dan test edin:
   ```bash
   echo $DATABASE_URL
   ```

### **Sorun 3: Frontend Backend'e Bağlanamıyor (CORS)**

**Çözüm:**
1. **api** servisinde `CORS_ORIGIN` kontrol edin
2. Frontend URL'i ekleyin (virgülle ayırarak)
3. **Save** → Otomatik redeploy

### **Sorun 4: Deployment Başarısız**

**Çözüm:**
1. **Build Logs** kontrol edin
2. TypeScript hataları varsa **normal** (noEmitOnError: false)
3. `dist/` klasörü oluşuyorsa **başarılı**
4. Eğer `npm install` hatası varsa:
   - GitHub'da `package-lock.json` var mı kontrol edin
   - Yoksa local'de `npm install` çalıştırıp push edin

### **Sorun 5: SSL Sertifikası Yüklenmiyor**

**Çözüm:**
1. DNS kayıtlarının yayılması 24 saat sürebilir
2. `nslookup sanocandle.com` ile kontrol edin
3. DNS doğruysa **Settings** → **Domains** → **Verify**

---

## 💰 **MALİYET HESAPLAMA**

### **DigitalOcean App Platform Fiyatlandırması**

| Kaynak | Plan | Maliyet |
|--------|------|---------|
| **API Service** | Basic (512 MB RAM, 1 vCPU) | $5/ay |
| **Web Static Site** | Ücretsiz | $0 |
| **MySQL Database** | Development (1 GB RAM) | $15/ay |
| **Bandwidth** | 100 GB dahil | $0 |

**Toplam:** $20/ay

**İlk 60 Gün:** $0 ($200 ücretsiz kredi ile)

### **Maliyet Optimizasyonu**

**Daha Ucuz Seçenekler:**

1. **Harici Database Kullanın:**
   - [PlanetScale](https://planetscale.com) (Ücretsiz 5 GB)
   - [Railway](https://railway.app) ($5/ay)
   - Toplam: $5/ay (sadece API service)

2. **Frontend'i Vercel'de Host Edin:**
   - DigitalOcean: Sadece API ($5/ay)
   - Vercel: Frontend (ücretsiz)
   - Toplam: $5/ay

---

## 🔄 **OTOMATİK DEPLOYMENT**

### **GitHub'a Push = Otomatik Deploy**

Artık her kod değişikliğinde:

```bash
git add .
git commit -m "Yeni özellik eklendi"
git push
```

**DigitalOcean otomatik olarak:**
1. Kodu çeker
2. Build eder
3. Deploy eder
4. Health check yapar
5. Canlıya alır

**Süre:** 2-3 dakika

---

## 📊 **MONİTORİNG**

### **Performans İzleme**

**DigitalOcean Dashboard:**
- **Insights** sekmesi → CPU, RAM, Network grafikleri
- **Runtime Logs** → Hata logları
- **Build Logs** → Build hataları

**Alerts Kurulumu:**
1. **Settings** → **Alerts**
2. **Create Alert**
3. Koşul: CPU > 80% veya Memory > 90%
4. Email ile bildirim

---

## 🎯 **SONUÇ**

### **Tamamlanan Adımlar**

- ✅ GitHub repository oluşturuldu
- ✅ DigitalOcean App Platform kuruldu
- ✅ Otomatik deployment aktif
- ✅ Database migration yapıldı
- ✅ SSL sertifikası eklendi
- ✅ Custom domain bağlandı (opsiyonel)

### **Site Canlı!**

**Frontend:** `https://sanocandle.com`  
**Backend API:** `https://api.sanocandle.com`  
**Admin Panel:** `https://sanocandle.com/admin`

---

## 📞 **DESTEK**

### **DigitalOcean Destek**
- [Community Forums](https://www.digitalocean.com/community)
- [Documentation](https://docs.digitalocean.com/products/app-platform/)
- [Support Tickets](https://cloud.digitalocean.com/support) (ücretli planlarda)

### **Proje Sorunları**
- GitHub Issues
- Email: [email protected]

---

## 🚀 **BAŞARILAR!**

Site artık canlıda ve otomatik deployment ile güncellemeler çok kolay!

**Önemli Notlar:**
1. Admin şifresini değiştirin!
2. Iyzipay production API key'lerini ekleyin
3. Email SMTP ayarlarını yapın
4. Google Analytics ekleyin (opsiyonel)

**Keyifli satışlar!** 🕯️
