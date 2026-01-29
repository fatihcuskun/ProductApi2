# Task2 Full Stack Project

Bu proje, **Full Stack Developer - Task 2** kapsamında geliştirilmiştir. Kullanıcıların ürünleri görüntüleyip ekleyebildiği bir **.NET backend API** ve bu API ile iletişim kuran bir **Next.js frontend** uygulamasından oluşmaktadır.

---

## Backend

- Katmanlı mimari (Onion Architecture) kullanılmıştır.
- Ürün ekleme, güncelleme, silme ve listeleme işlemleri **CQRS** prensibine uygun şekilde organize edilmiştir.
- **Entity Framework Core** ile PostgreSQL veritabanı yönetimi yapılmıştır.
- Ürün listeleme işlemleri **Redis Cache** ile hızlandırılmıştır.
- JWT tabanlı **kimlik doğrulama** ile güvenli API uç noktaları oluşturulmuştur.
- Swagger kullanılarak API dokümantasyonu sağlanmıştır.
- Global exception handling ve Serilog ile basit loglama uygulanmıştır.

---

## Frontend

- **Next.js 16+ (App Router), TypeScript, TailwindCSS** kullanılmıştır.
- Backend API’den ürün verileri çekilmiş ve grid halinde listelenmiştir.
- Ürün ekleme, güncelleme ve silme işlemleri **RTK (Redux Toolkit)** ile state üzerinden yönetilmektedir.
- Ürün detay sayfası **dinamik route** (`/products/:id`) ile oluşturulmuştur.
- Çok dilli destek için **next-intl** kullanılabilir.
- Performans ve SEO odaklı: sayfalar SSR veya ISR ile render edilir, ürün adına göre dinamik meta etiketleri eklenir ve görseller `next/image` ile lazy load edilir.

---

## Kurulum

1. **Backend**:
    ```bash
    cd Task2.API
    dotnet restore
    dotnet build
    dotnet run
    ```
    - PostgreSQL ve Redis servislerinin çalıştığından emin olun.
    - Gerekli connection string ve JWT secret `.env` veya `appsettings.json` içinde yapılandırılmalıdır.

2. **Frontend**:
    ```bash
    cd task2-frontend
    npm install
    npm run dev
    ```
    - Frontend, `http://localhost:5171` adresindeki backend API’ye bağlanır.

---

## Kullanım

- Tarayıcıda `http://localhost:3000` adresine giderek ürünleri görüntüleyebilir ve sepete ekleyebilirsiniz.
- Admin paneli üzerinden ürünleri ekleyip, güncelleyip veya silebilirsiniz.
- JWT login/register yapısı ile kullanıcı güvenliği sağlanmıştır.

---

## Notlar

- Kodlar `test/v1.0.0` branch’inde geliştirilmiş ve düzenli commit’ler yapılmıştır.
- Tüm işlemler SOLID prensiplerine uygun şekilde tasarlanmıştır.

