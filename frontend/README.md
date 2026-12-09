https://batuhandemir-frontend.vercel.app

# Kampüs Etkinlikleri

Canlı adres yukarıdaki satırda (Vercel). Repoda iki uygulama var: `frontend/` (Vite + React + TypeScript, Vercel'de yayında) ve `backend/` (Node + Express REST API, MongoDB Atlas; şimdilik sadece yerelde). `sprint1/`, `sprint2/`, `sprint3/` önceki sprintlerin olduğu gibi bırakılmış hâlleridir.

## Backend

```bash
cd backend
cp .env.example .env   # MONGODB_URI ve JWT_SECRET doldurulur
npm install
npm run seed     # 6 etkinliği veritabanına yazar
npm run dev      # http://localhost:3000
```

`backend/.env` içinde `CORS_ORIGIN` frontend adresi olmalı (`http://localhost:5173`). Uçlar: `GET /health`, `GET /events` (`?search=`, `?category=`), `GET /events/upcoming`, `GET /events/:id`, `POST /events`, `PATCH /events/:id`, `DELETE /events/:id` (yazma uçları JWT ister, yalnız sahibi değiştirebilir); `POST /auth/register`, `POST /auth/login`, `GET /auth/me`. REST sözleşmesi ve ayrıntılar [backend/README.md](backend/README.md) içinde; Postman collection `backend/requests/kampus-api.json`.

## Kurulum ve çalıştırma

```bash
cd frontend
cp .env.example .env   # VITE_API_BASE_URL = backend adresi (http://localhost:3000)
npm install
npm run dev      # geliştirme sunucusu, http://localhost:5173
npm run build    # üretim derlemesi (dist/)
npm run preview  # derlenmiş hâli aç
npm run lint     # oxlint
npm run format   # prettier
```

## Route listesi

| Adres | Sayfa | Açıklama |
| --- | --- | --- |
| `/` | HomePage | Tarihi en yakın 2 etkinlik |
| `/events` | EventsPage | Tüm etkinlikler, arama ve kategori filtresi |
| `/events/:id` | EventDetailPage | Tek etkinliğin detayı; id yoksa "Sayfa bulunamadı" |
| `/login` | LoginPage | Giriş; başarılıysa token saklanır ve yönetim sayfasına geçilir, 401'de mesaj |
| `/register` | RegisterPage | Kayıt; başarılıysa otomatik giriş, aynı e-postada 409 mesajı |
| `/forgot-password` | ForgotPasswordPage | Şifre yenileme bağlantısı (demo) |
| `/admin` | AdminPage | Etkinlik tablosu (giriş ister); Düzenle ve Sil yalnız sahibine |
| `/admin/new` | AddEventPage | Yeni etkinlik formu (giriş ister) |
| `/admin/:id/edit` | EditEventPage | Düzenleme formu (giriş ister, yalnız sahibi) |
| `*` | NotFoundPage | Eşleşmeyen adresler |

Etkinlikler, kayıt ve giriş backend API'sinden gelir (Axios, tek ortak istemci `src/api/client.ts`). Giriş yapınca token `localStorage`'da tutulur ve korumalı isteklere `Authorization: Bearer` başlığıyla eklenir; yönetim, ekleme ve düzenleme sayfaları giriş ister, Düzenle ve Sil yalnızca etkinliğin sahibine görünür. Frontend ve backend aynı anda açık olmalı (iki terminal).

## frontend/src klasörü

| Yol | Görevi |
| --- | --- |
| `main.tsx` | React'i başlatır; `BrowserRouter` ve `EventsProvider` ile `App`'i sarar. |
| `App.tsx` | Header, Navigation, `Routes` ve Footer. State yok. |
| `App.css` | Uygulamanın stilleri (renk ve font öğrenci numarasından türetilir). |
| `components/layout/` | `Header`, `Navigation` (NavLink menü), `Footer`. |
| `components/events/` | `EventCard`, `EventList`, `EventFilter`, `EventDetail`. |
| `components/forms/EventForm.tsx` | Controlled etkinlik formu; `initialData`, `submitText`, `onSubmit`. |
| `api/` | `client.ts` (Axios istemcisi, token interceptor'ı, hata mesajı), `event-service.ts`, `auth-service.ts`. |
| `context/EventsContext.tsx` | Etkinlik listesi (API'den), `loading`/`error`, `addEvent`, `updateEvent`, `deleteEvent`; `useEvents` hook'u. |
| `context/AuthContext.tsx` | Oturum: `user`, `loading`, `login`, `logout`; açılışta token varsa `/auth/me`. |
| `pages/` | 10 route'un sayfa bileşenleri. |
| `types/` | `campus-event.ts` (CampusEvent `_id`/`owner` ile, Category), `event-form.ts`, `user.ts`. |
| `utils/` | `format-date.ts` (`GG-AA-YYYY` ↔ `YYYY-AA-GG`, görüntüleme), `validate-event.ts`, `event-payload.ts`. |

## Diğer dosyalar

| Dosya | Görevi |
| --- | --- |
| `package.json`, `package-lock.json` | Komutlar ve paket sürümleri. |
| `vite.config.ts` | Vite ayarları; CSS küçültme kapalı (numaradan türeyen renk bozulmasın diye). |
| `vercel.json` | Tüm adresleri `index.html`'e yönlendirir; `/events/event-2` gibi adresler yenilenince de açılır. |
| `tsconfig*.json` | TypeScript ayarları. |
| `index.html` | Tek HTML, içinde `div#root`. |
| `public/` | Olduğu gibi kopyalanan dosyalar (`afis.svg`). |
