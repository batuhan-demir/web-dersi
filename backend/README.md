# Kampüs Etkinlikleri · Backend

Etkinlikleri JSON olarak veren Node + Express sunucusu. Veri MongoDB Atlas'ta (Mongoose) tutulur.

## Çalıştırma

```bash
cd backend
cp .env.example .env   # PORT, MONGODB_URI, JWT_SECRET, JWT_EXPIRES_IN, CORS_ORIGIN
npm install
npm run seed           # 6 etkinliği veritabanına yazar (öncekileri siler)
npm run dev            # node --watch, http://localhost:3000
npm start              # izleme olmadan
```

## Ortam değişkenleri

| Değişken         | Açıklama                                                                                                    | Varsayılan |
| ---------------- | ----------------------------------------------------------------------------------------------------------- | ---------- |
| `PORT`           | Sunucunun dinlediği port                                                                                    | `3000`     |
| `MONGODB_URI`    | MongoDB bağlantı adresi (Atlas ya da yerel)                                                                 | —          |
| `JWT_SECRET`     | Token imzalama anahtarı (uzun, rastgele; yoksa sunucu açılmaz)                                              | —          |
| `JWT_EXPIRES_IN` | Token geçerlilik süresi                                                                                     | `1h`       |
| `CORS_ORIGIN`    | Tarayıcıdan istek atmasına izin verilen frontend adresi (ör. `http://localhost:5173`); yoksa sunucu açılmaz | —          |

`.env` GitHub'a gönderilmez; `.env.example` hangi değişkenlerin gerektiğini gösterir.

## Kimlik ve yetki

| Method | Endpoint         | Amaç                                             | Başarılı                | Hata     |
| ------ | ---------------- | ------------------------------------------------ | ----------------------- | -------- |
| POST   | `/auth/register` | Kayıt (`name`, `email`, `password` ≥ 6 karakter) | 201 · kullanıcı         | 400, 409 |
| POST   | `/auth/login`    | Giriş                                            | 200 · `{ token, user }` | 400, 401 |
| GET    | `/auth/me`       | Token sahibini döndür                            | 200 · kullanıcı         | 401      |

Parola veritabanında bcrypt hash olarak tutulur; hiçbir yanıtta `passwordHash` yoktur. Yanlış parola ile olmayan e-posta aynı 401 mesajını verir. Token `Authorization: Bearer <token>` başlığıyla gönderilir; eksik, bozuk, Bearer'sız, başka anahtarla imzalanmış ya da süresi dolmuş token 401 alır.

## REST sözleşmesi

| Method | Endpoint           | Amaç                                                                                      | Başarılı           | Hata               | Durum     |
| ------ | ------------------ | ----------------------------------------------------------------------------------------- | ------------------ | ------------------ | --------- |
| GET    | `/health`          | Sunucu ayakta mı (`status`, `time`, `student`)                                            | 200                | —                  | çalışıyor |
| GET    | `/events`          | Listeyi getir; `?search=` başlıkta arar, `?category=`                                     | 200                | —                  | çalışıyor |
| GET    | `/events/upcoming` | Bugün ve sonrası, tarihe göre sıralı                                                      | 200                | —                  | çalışıyor |
| GET    | `/events/:id`      | Tek etkinlik                                                                              | 200                | 404                | çalışıyor |
| POST   | `/events`          | Yeni etkinlik (`title`, `category`, `date` zorunlu); token ister, `owner` token'dan gelir | 201                | 400, 401           | çalışıyor |
| PATCH  | `/events/:id`      | Sadece gönderilen alanları güncelle; token ister, yalnız sahibi                           | 200 · güncel kayıt | 400, 401, 403, 404 | çalışıyor |
| DELETE | `/events/:id`      | Sil; token ister, yalnız sahibi                                                           | 204 · gövde yok    | 401, 403, 404      | çalışıyor |

Tarih her yerde `GG-AA-YYYY` biçimindedir (`"15-10-2026"`); veritabanında gerçek `Date` olarak saklanır. Geçersiz ya da olmayan id her yerde 404. PATCH'te `_id`, `owner`, `createdAt`, `updatedAt`, `__v` değiştirilemez (400), boş gövde 400. Her etkinliğin bir `owner`'ı vardır (oluşturan kullanıcının `_id`'si); başkasının etkinliğini değiştirmeye çalışan 403 alır. GET istekleri token istemez.

Bütün hatalar aynı biçimde döner:

```json
{ "error": { "message": "Event not found" } }
```

## Klasör yapısı

| Dosya                                 | İşi                                                                        |
| ------------------------------------- | -------------------------------------------------------------------------- |
| `src/app.js`                          | Express uygulaması, middleware'ler, route'ları bağlar                      |
| `src/server.js`                       | `.env`'i okur, veritabanına bağlanır, portu dinler                         |
| `src/config/database.js`              | Mongoose bağlantısı                                                        |
| `src/models/event-model.js`           | Event şeması (tarih setter/getter ile)                                     |
| `src/models/user-model.js`            | User şeması (`passwordHash` yanıtlara çıkmaz)                              |
| `src/middleware/auth.js`              | Bearer token'ı doğrular, `req.user` doldurur                               |
| `src/controllers/auth-controller.js`  | register, login, me                                                        |
| `src/routes/auth-routes.js`           | `/auth` adresleri                                                          |
| `src/utils/date.js`                   | `GG-AA-YYYY` ↔ `Date` dönüşümü, bugünün başı                               |
| `src/routes/event-routes.js`          | Hangi adres hangi fonksiyona gider                                         |
| `src/controllers/event-controller.js` | İsteği işler, yanıtı döndürür                                              |
| `src/data/seed-events.js`             | Seed verisi (6 etkinlik, 2'si geçmiş tarihli)                              |
| `src/seed.js`                         | Etkinlik ve kullanıcıları temizler, seed kullanıcısı ve 6 etkinlik yazar   |
| `requests/kampus-api.json`            | Postman collection (24 istek: sağlık, etkinlikler, kayıt, giriş, sahiplik) |
| `requests/run-results.json`           | Sprint 9 collection çalıştırma sonucu (newman raporu)                      |

## Postman

`requests/kampus-api.json` dosyasını Postman'e import et ya da komut satırından çalıştır (sunucu açıkken):

```bash
npx newman run requests/kampus-api.json
```
