# 🎵 TONE SPACE - Frontend Web Application

**Professional Studio Booking System | Modern UI/UX with TailwindCSS & DaisyUI**

---

## 📋 Daftar Isi
- [Overview](#overview)
- [Struktur Folder](#struktur-folder)
- [Fitur Utama](#fitur-utama)
- [Tech Stack](#tech-stack)
- [Persyaratan](#persyaratan)
- [Setup & Instalasi](#setup--instalasi)
- [Konfigurasi API](#konfigurasi-api)
- [File Descriptions](#file-descriptions)
- [API Endpoints yang Diperlukan](#api-endpoints-yang-diperlukan)
- [Troubleshooting](#troubleshooting)
- [Tips & Best Practices](#tips--best-practices)

---

## 🎯 Overview

**TONE SPACE** adalah aplikasi web modern untuk pemesanan studio musik profesional. Sistem ini menyediakan:

- ✅ Autentikasi user berbasis token JWT
- ✅ Browse & filter studio musik dengan gambar dinamis
- ✅ Booking sistem dengan jadwal real-time
- ✅ Manajemen pembayaran terintegrasi
- ✅ Dashboard interaktif dengan design responsif
- ✅ Dark theme modern dengan glassmorphism effect

---

## 📁 Struktur Folder

```
tonespace-frontend/
├── login.html              # Halaman login dengan glassmorphism
├── dashboard.html          # Halaman utama - daftar studio
├── booking.html            # Form booking dengan smart filtering
├── payment.html            # Konfirmasi pembayaran
├── css/
│   └── style.css          # Custom stylesheet (opsional)
├── js/
│   ├── auth.js            # Logic autentikasi & session
│   └── api.js             # Helper function API requests
└── README.md              # File dokumentasi ini
```

---

## ✨ Fitur Utama

### 1. **Autentikasi (login.html)**
- Login form dengan glassmorphism design
- Loading animation saat proses login
- Token storage di localStorage
- Proteksi halaman dengan `checkAuth()`
- Logout functionality

### 2. **Dashboard (dashboard.html)**
- Grid responsif 3 kolom (desktop) / 1 kolom (mobile)
- Gambar studio dinamis dari Unsplash (10 variasi)
- Hover effects & transitions smooth
- Price badge dengan gradient
- Location badge dengan icon
- Direct link ke booking page

### 3. **Booking (booking.html)**
- Form multi-step yang terstruktur
- Smart jadwal filtering berdasarkan studio
- Validasi form lengkap
- Error handling dengan alert messages
- Pemusik selection dengan fallback handling
- Real-time availability checking

### 4. **Pembayaran (payment.html)**
- Input validation untuk jumlah pembayaran
- Metode pembayaran (3 pilihan)
- Currency formatting otomatis
- Success & error alerts
- Payment confirmation flow
- Admin verification notification

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend Framework** | HTML5, Vanilla JavaScript (ES6+) |
| **Styling** | TailwindCSS v3 + DaisyUI v4.4.19 |
| **API Communication** | Fetch API, JWT Token |
| **Date/Time** | JavaScript Date API, toLocaleString() |
| **Storage** | localStorage (JWT Token) |
| **CDN** | jsDelivr, Unpkg |

**External Libraries:**
```html
<script src="https://cdn.tailwindcss.com"></script>
<link href="https://cdn.jsdelivr.net/npm/daisyui@4.4.19/dist/full.min.css" rel="stylesheet">
```

---

## ✅ Persyaratan

### Client-Side:
- ✔️ Modern browser (Chrome, Firefox, Safari, Edge)
- ✔️ Internet connection (untuk CDN & API calls)
- ✔️ JavaScript enabled

### Server-Side:
- ✔️ Django REST Framework backend
- ✔️ CORS enabled untuk frontend domain
- ✔️ Database dengan models: Studio, Jadwal, Pemusik, Booking, Pembayaran

---

## 🚀 Setup & Instalasi

### Opsi 1: Local Development (File-based)

1. **Clone atau download file-file frontend**
```bash
cd d:\FRAMEWORK PRG\TONESPACE_FRONTEND
```

2. **Buka dengan browser**
```bash
# Windows
start login.html

# atau buka manual di browser
# file:///d:/FRAMEWORK%20PRG/TONESPACE_FRONTEND/login.html
```

### Opsi 2: Development Server (Recommended)

Gunakan Python's built-in server:
```bash
cd d:\FRAMEWORK PRG\TONESPACE_FRONTEND
python -m http.server 8080
```

Kemudian akses: `http://localhost:8080/login.html`

### Opsi 3: Live Server (VS Code)

1. Install extension "Live Server" di VS Code
2. Right-click `login.html` → "Open with Live Server"
3. Otomatis refresh saat ada perubahan file

---

## 🔌 Konfigurasi API

### 1. Update API_BASE URL

Edit `js/auth.js`:
```javascript
const API_BASE = "http://127.0.0.1:8000/api/";
```

**Ubah sesuai dengan URL backend Anda:**
- Local: `http://127.0.0.1:8000/api/`
- Development: `http://dev.tonespace.local/api/`
- Production: `https://api.tonespace.com/api/`

### 2. CORS Configuration (Django)

Pastikan Django backend sudah configure CORS:

```python
# settings.py
INSTALLED_APPS = [
    # ...
    'corsheaders',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.common.CommonMiddleware',
    # ...
]

CORS_ALLOWED_ORIGINS = [
    "http://localhost:8080",
    "http://127.0.0.1:8080",
    "http://localhost:3000",
]
```

### 3. Test Koneksi API

Buka browser console (F12) dan jalankan:
```javascript
fetch('http://127.0.0.1:8000/api/login/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: 'test', password: 'test' })
})
.then(r => r.json())
.then(d => console.log(d))
```

---

## 📄 File Descriptions

### **login.html**
- **Purpose:** Halaman autentikasi user
- **Features:** 
  - Glassmorphism background dengan blur effect
  - Loading spinner saat login
  - Error handling dengan alert
- **Requires:** `js/auth.js`, TailwindCSS, DaisyUI
- **Flow:** Username/Password → Token Storage → Redirect ke Dashboard

### **dashboard.html**
- **Purpose:** Landing page utama, menampilkan daftar studio
- **Features:**
  - Grid layout responsif dengan 10 studio images
  - Hover effects dengan image zoom
  - Price display dengan format currency
  - Location badge dengan SVG icon
- **Requires:** `js/auth.js`, `js/api.js`
- **API Call:** `GET /api/studios/`
- **Flow:** Fetch studios → Map data → Display cards → Link ke booking

### **booking.html**
- **Purpose:** Form pemesanan studio dengan filtering jadwal
- **Features:**
  - 3-step form (Pemusik → Studio → Jadwal)
  - Smart filtering jadwal berdasarkan studio
  - Availability checking (`is_tersedia` field)
  - Comprehensive error messages
- **Requires:** `js/auth.js`, `js/api.js`
- **API Calls:**
  - `GET /api/pemusik/`
  - `GET /api/studios/`
  - `GET /api/jadwal/`
  - `POST /api/booking/`
- **Flow:** Load data → Select pemusik/studio → Filter jadwal → Submit booking

### **payment.html**
- **Purpose:** Konfirmasi pembayaran booking
- **Features:**
  - Metode pembayaran (3 pilihan)
  - Currency input validation
  - Payment info instructions
  - Success/error alerts
- **Requires:** `js/auth.js`, `js/api.js`
- **API Call:** `POST /api/pembayaran/`
- **Flow:** Input booking ID → Select metode → Confirm payment → Redirect

### **js/auth.js**
- **Purpose:** Handle autentikasi & session management
- **Functions:**
  - `login()` - Process login dengan validation
  - `checkAuth()` - Verify token di localStorage
  - `logout()` - Clear session & redirect
- **Stores:** JWT token di `localStorage.token`

### **js/api.js**
- **Purpose:** Helper untuk API requests dengan authorization
- **Functions:**
  - `apiRequest(endpoint, method, body)` - Generalized API call
  - `buatBooking(jadwalId, pemusikId)` - POST booking request
- **Auto-handles:** 
  - Token attachment di headers
  - 401 responses (auto logout)
  - 204 No Content responses

---

## 📡 API Endpoints yang Diperlukan

Backend Django harus menyediakan endpoints berikut:

### Authentication
```
POST   /api/login/
Input:  { username, password }
Output: { access, refresh }
```

### Studios Management
```
GET    /api/studios/
Output: [{ id, nama, lokasi, harga_per_jam, deskripsi }, ...]
```

### Scheduling
```
GET    /api/jadwal/
Output: [{ 
    id, 
    studio, 
    studio_detail: { id, nama }, 
    jam_mulai, 
    jam_selesai, 
    is_tersedia 
}, ...]
```

### Musicians/Performers
```
GET    /api/pemusik/
Output: [{
    id,
    nama,
    user: { id, username, email },
    user_name,
    email
}, ...]
```

### Booking
```
POST   /api/booking/
Input:  { jadwal, pemusik }
Output: { id, status, created_at }

GET    /api/booking/
Output: [{ id, jadwal, pemusik, status, tanggal_booking }, ...]
```

### Payment
```
POST   /api/pembayaran/
Input:  { 
    booking, 
    metode_pembayaran, 
    total_bayar, 
    bukti_transaksi 
}
Output: { id, status, tanggal_pembayaran }
```

---

## 🐛 Troubleshooting

### ❌ "Akses Ditolak: Periksa Username/Password Anda!"

**Penyebab:**
- Username/password salah
- Backend API tidak berjalan
- API endpoint tidak sesuai

**Solusi:**
1. Check backend berjalan: `python manage.py runserver`
2. Verify API_BASE di `js/auth.js` benar
3. Buka DevTools (F12) → Network → check request ke `/api/login/`

---

### ❌ "Undefined" di dropdown Jadwal/Pemusik

**Penyebab:**
- Data kosong di database
- Field names tidak sesuai dengan serializer
- API response structure berbeda

**Solusi:**
```javascript
// Di booking.html, update mapping:
pemusik.map(p => `
    <option>${p.nama || p.user?.username || 'Pemusik ' + p.id}</option>
`)
```

---

### ❌ CORS Error: "No 'Access-Control-Allow-Origin' header"

**Penyebab:** Django CORS belum dikonfigurasi

**Solusi:**
```bash
pip install django-cors-headers
```

```python
# settings.py
INSTALLED_APPS = ['corsheaders', ...]
MIDDLEWARE = ['corsheaders.middleware.CorsMiddleware', ...]
CORS_ALLOWED_ORIGINS = ["http://localhost:8080"]
```

---

### ❌ "Gagal memuat data dari server!"

**Penyebab:**
- Network request failed
- API endpoint tidak ada (404)
- Server error (500)

**Solusi:**
1. Buka DevTools → Console untuk error detail
2. Check Network tab → lihat response status
3. Verify endpoint di Django `urls.py`
4. Cek data di Django Admin

---

## 💡 Tips & Best Practices

### 1. **Development Mode**
```bash
# Start backend
cd your-django-project
python manage.py runserver

# Start frontend (di terminal lain)
cd tonespace-frontend
python -m http.server 8080
```

### 2. **Testing API Endpoints**
Gunakan Postman atau cURL:
```bash
curl -X POST http://127.0.0.1:8000/api/login/ \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin"}'
```

### 3. **Debug dengan Browser DevTools**
```javascript
// Di console, test API:
const token = localStorage.getItem('token');
console.log('Token:', token);

// Test fetch:
fetch('http://127.0.0.1:8000/api/studios/', {
    headers: { 'Authorization': `Bearer ${token}` }
})
.then(r => r.json())
.then(d => console.log(d))
```

### 4. **Responsive Design Testing**
- F12 → Toggle Device Toolbar (Ctrl+Shift+M)
- Test di: Mobile, Tablet, Desktop

### 5. **Performance Tips**
- Images dari Unsplash sudah optimized
- Lazy load images jika perlu
- Minimize API calls dengan data caching
- Use `allJadwal` state untuk filtering

### 6. **Security Notes**
- JWT token hanya disimpan di localStorage (simple setup)
- Untuk production, gunakan httpOnly cookies
- Validate semua input di backend
- Never expose sensitive data di frontend

### 7. **Customization**
- Edit warna: Change `emerald` to `blue`, `cyan`, dll
- Edit font: Change di `<h2 class="text-3xl...">`
- Edit images: Update URL di studioImages array
- Edit messages: Ubah text di alert() atau showError()

---

## 📞 Support & Contact

Jika ada pertanyaan atau bug:
1. Check browser console (F12) untuk error details
2. Check backend logs
3. Verify API endpoints dengan Postman
4. Check network tab di DevTools

---

## 📝 Changelog

### v1.0 (29 Jan 2026)
- ✅ Complete frontend implementation
- ✅ Login system dengan JWT
- ✅ Dashboard dengan dynamic images
- ✅ Smart booking form dengan filtering
- ✅ Payment confirmation system
- ✅ Professional UI/UX dengan TailwindCSS & DaisyUI
- ✅ Comprehensive error handling
- ✅ Responsive design

---

## 📄 License

Developed for TONE SPACE Studio Booking System

---

**Happy Booking! 🎵 Enjoy your studio sessions!**
