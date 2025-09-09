# Mini CRUD — React + TypeScript + Vite

Bu proje, **JSONPlaceholder** verilerini kullanarak **Users** ve **Posts** için listeleme ve **CRUD** (Create / Read / Update / Delete) işlemlerini gösteren basit bir örnektir.  
Ayrıca `userId` üzerinden **Posts → Users ilişkisini** UI’da kullanıcı adını göstererek ve kullanıcı filtresi ile vurgular.

> Canlı Demo: `http://localhost:5173/` (Vercel/Netlify’e deploy edince burayı linkle güncelle)  
> Kaynak Kod: `https://github.com/<kullanici-adin>/<repo-adi>` (kendi repo adresinle değiştir)

---

## Teknolojiler
- **React** (TypeScript)
- **Vite**
- **React Router**
- **ESLint** (modern config: `eslint.config.js`)
- **JSONPlaceholder** (demo API)

---

## Gereksinimler
- **Node.js** LTS (önerilir)  
  Sürüm kontrolü:
  ```bash
  node -v
  npm -v

---

## Kurulum ve Çalıştırma
Projeyi klonladıktan sonra:
~~~
npm install
npm run dev
# Çıktıdaki adresi tarayıcıda aç (genelde http://localhost:5173)
~~~

---

## Komutlar
- `npm run dev` — Geliştirme sunucusu  
- `npm run build` — Production build (çıktı: `dist/`)  
- `npm run preview` — Build önizleme  
- `npm run lint` — ESLint kontrolü (**0 problem** hedef)

---

## Proje Yapısı

src/
├─ api/
│ └─ client.ts # Fetch helper (GET/POST/PUT/DELETE)
├─ components/
│ ├─ Layout.tsx # Üst menü + sayfa düzeni
│ ├─ UserForm.tsx # Kullanıcı formu (create/update)
│ └─ PostForm.tsx # Post formu (create/update, user select)
├─ pages/
│ ├─ Home.tsx # Users / Posts linkleri
│ ├─ Users.tsx # Users listesi + CRUD
│ └─ Posts.tsx # Posts listesi + CRUD + kullanıcı filtresi + ilişki
├─ types.ts # TS tipleri (User, Post)
├─ App.tsx # Rotalar
├─ main.tsx # Uygulama girişi (BrowserRouter)
└─ index.css # Basit stiller (responsive)


---

## Sayfalar ve Özellikler
- **Home**: Users ve Posts sayfalarına linkler.  
- **Users**: `id`, `name`, `username`, `email` listelenir; **Ekle / Düzenle / Sil** yapılır.  
- **Posts**: `userId`, `id`, `title` listelenir; **Ekle / Düzenle / Sil** yapılır.  
  - Tabloda `userId`’ye karşılık gelen **kullanıcı adı** gösterilir.  
  - Üstte **kullanıcı filtresi** ile postlar süzülür.

---

## API
Tüm veriler demo amaçlı **JSONPlaceholder**’dan çekilir: https://jsonplaceholder.typicode.com/

Kullanılan uç noktalar:
- `GET /users`
- `POST /users`
- `PUT /users/:id`
- `DELETE /users/:id`
- `GET /posts?_limit=20`
- `POST /posts`
- `PUT /posts/:id`
- `DELETE /posts/:id`

> **Önemli:** JSONPlaceholder **yazma/silme işlemlerini kalıcı tutmaz**. UI’da state güncellendiği için değişiklikleri görürsün; **sayfayı yenileyince** API’dan gelen varsayılan veri geri gelir (demo davranışı).

---

## Lint (ESLint)
Modern ESLint yapılandırması kullanılır: **`eslint.config.js`**  
Çalıştırma:
~~~
npm run lint
~~~

---

## Deploy

### Vercel (önerilir)
1) Projeyi GitHub’a push et.  
2) https://vercel.com → **New Project** → repoyu seç.  
3) Framework otomatik **Vite**.  
4) **Build:** `npm run build` — **Output:** `dist`  
5) **Deploy** → çıkan URL’yi yukarıdaki “Canlı Demo”ya ekle.

### Netlify
1) https://app.netlify.com → **Add new site → Import an existing project**  
2) **Build:** `npm run build` — **Publish:** `dist`  
3) SPA yönlendirmesi için (gerekirse) `public/_redirects` dosyası:


---

## Troubleshooting
- **PowerShell “npm.ps1 cannot be loaded”** → Komut İstemi (cmd) kullan ya da PowerShell’de:
  ~~~powershell
  Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
  ~~~
- **ESLint `.eslintignore` uyarısı** → Ignore için `eslint.config.js` içindeki `ignores` alanı kullanılır (projede ayarlı).  
- **Beyaz sayfa / 404 (deploy)** → SPA yönlendirmesini (yukarıda) ekle.  
- **Port meşgul** → `npm run dev` farklı port önerebilir; onu kullan.

---

## Değerlendirme Kriterleri ile Uyum
- **Fonksiyonel doğruluk:** Users/Posts için CRUD + `userId` ilişkisi.  
- **Yapı:** `api/`, `components/`, `pages/`, `types.ts` ile düzenli.  
- **TypeScript:** `User`, `Post` tipleri ve fonksiyon imzaları.  
- **Kod kalitesi/ESLint:** Lint hatasız hedef.  
- **UI/UX:** Temiz tablo & form, basit responsive yapı, kullanıcı filtresi.

---

## Lisans
MIT
