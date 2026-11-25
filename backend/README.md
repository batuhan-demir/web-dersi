# Kampüs Etkinlikleri · Backend

Etkinlikleri JSON olarak veren Node + Express sunucusu. Veri MongoDB Atlas'ta (Mongoose) tutulur.

## Çalıştırma

```bash
cd backend
cp .env.example .env   # PORT ve MONGODB_URI
npm install
npm run seed           # 6 etkinliği veritabanına yazar (öncekileri siler)
npm run dev            # node --watch, http://localhost:3000
npm start              # izleme olmadan
```

## Ortam değişkenleri

| Değişken      | Açıklama                                    | Varsayılan |
| ------------- | ------------------------------------------- | ---------- |
| `PORT`        | Sunucunun dinlediği port                    | `3000`     |
| `MONGODB_URI` | MongoDB bağlantı adresi (Atlas ya da yerel) | —          |

`.env` GitHub'a gönderilmez; `.env.example` hangi değişkenlerin gerektiğini gösterir.

## REST sözleşmesi

| Method | Endpoint           | Amaç                                                  | Başarılı           | Hata     | Durum     |
| ------ | ------------------ | ----------------------------------------------------- | ------------------ | -------- | --------- |
| GET    | `/health`          | Sunucu ayakta mı (`status`, `time`, `student`)        | 200                | —        | çalışıyor |
| GET    | `/events`          | Listeyi getir; `?search=` başlıkta arar, `?category=` | 200                | —        | çalışıyor |
| GET    | `/events/upcoming` | Bugün ve sonrası, tarihe göre sıralı                  | 200                | —        | çalışıyor |
| GET    | `/events/:id`      | Tek etkinlik                                          | 200                | 404      | çalışıyor |
| POST   | `/events`          | Yeni etkinlik (`title`, `category`, `date` zorunlu)   | 201                | 400      | çalışıyor |
| PATCH  | `/events/:id`      | Sadece gönderilen alanları güncelle                   | 200 · güncel kayıt | 400, 404 | çalışıyor |
| DELETE | `/events/:id`      | Sil                                                   | 204 · gövde yok    | 404      | çalışıyor |

Tarih her yerde `GG-AA-YYYY` biçimindedir (`"15-10-2026"`); veritabanında gerçek `Date` olarak saklanır. Geçersiz ya da olmayan id her yerde 404. PATCH'te `_id`, `createdAt`, `updatedAt`, `__v` değiştirilemez (400), boş gövde 400.

Bütün hatalar aynı biçimde döner:

```json
{ "error": { "message": "Event not found" } }
```

## Klasör yapısı

| Dosya                                 | İşi                                                   |
| ------------------------------------- | ----------------------------------------------------- |
| `src/app.js`                          | Express uygulaması, middleware'ler, route'ları bağlar |
| `src/server.js`                       | `.env`'i okur, veritabanına bağlanır, portu dinler    |
| `src/config/database.js`              | Mongoose bağlantısı                                   |
| `src/models/event-model.js`           | Event şeması (tarih setter/getter ile)                |
| `src/utils/date.js`                   | `GG-AA-YYYY` ↔ `Date` dönüşümü, bugünün başı          |
| `src/routes/event-routes.js`          | Hangi adres hangi fonksiyona gider                    |
| `src/controllers/event-controller.js` | İsteği işler, yanıtı döndürür                         |
| `src/data/seed-events.js`             | Seed verisi (6 etkinlik, 2'si geçmiş tarihli)         |
| `src/seed.js`                         | Koleksiyonu temizleyip seed verisini yazar            |
| `requests/kampus-api.json`            | Postman collection                                    |
| `requests/run-results.json`           | Collection çalıştırma sonucu (newman raporu)          |

## Postman

`requests/kampus-api.json` dosyasını Postman'e import et ya da komut satırından çalıştır (sunucu açıkken):

```bash
npx newman run requests/kampus-api.json
```
