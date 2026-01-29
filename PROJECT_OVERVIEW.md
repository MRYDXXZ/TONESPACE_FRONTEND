# 📋 PROJECT OVERVIEW - TONE SPACE

**Professional Studio Booking System | Decoupled Architecture**

---

## 🎯 1. Tujuan Aplikasi

### Problem Statement
Industri studio musik memerlukan sistem booking yang:
- **Efisien**: Mengelola jadwal studio secara real-time
- **Transparan**: User dapat melihat ketersediaan studio dengan jelas
- **Scalable**: Mampu menangani ribuan booking per hari
- **User-friendly**: Interface yang mudah digunakan untuk pemusik & admin

### Solusi TONE SPACE
Platform digital terpadu untuk:
1. ✅ **Penyewa (Musisi)** - Booking studio dengan mudah
2. ✅ **Pemilik Studio** - Mengelola jadwal & pembayaran
3. ✅ **Admin** - Monitor semua transaksi & verifikasi pembayaran

---

## ✨ 2. Fitur Utama

### A. User Features

#### 👤 **Authentication System**
```
├─ Login dengan username/password
├─ JWT Token-based session
├─ Auto-logout setelah 401 response
└─ Secure token storage di localStorage
```

#### 📅 **Studio Booking**
```
├─ Browse 10+ studio dengan gambar real
├─ Filter jadwal berdasarkan studio
├─ Realtime availability checking
├─ Multi-step form validation
└─ Booking confirmation
```

#### 💳 **Payment System**
```
├─ 3 metode pembayaran (Bank, E-Wallet, Cash)
├─ Currency formatting otomatis
├─ Payment verification workflow
└─ Invoice tracking
```

#### 📊 **Dashboard**
```
├─ Daftar studio dengan pricing
├─ Booking history & status
├─ Payment status tracking
└─ Profile management
```

### B. Admin Features
- ✅ Verifikasi pembayaran
- ✅ Manage studio & jadwal
- ✅ View reports & analytics
- ✅ User management

---

## 🏛️ 3. Arsitektur: Decoupled vs Microservices

### Mengapa DECOUPLED Architecture?

| Aspek | Monolith | Decoupled | Microservices |
|-------|----------|----------|--------------|
| **Kompleksitas** | Rendah | Medium | Tinggi |
| **Development** | Cepat | Balanced | Slow |
| **Maintenance** | Sulit | Mudah | Medium |
| **Scalability** | Terbatas | Baik | Excellent |
| **Cost** | Rendah | Medium | Tinggi |
| **Learning Curve** | Rendah | Medium | Tinggi |

### 🎯 Pilihan: DECOUPLED Architecture

**Alasan:**

#### ✅ **1. Separation of Concerns**
```
Frontend (JavaScript/HTML/CSS)
    ↓ HTTP/REST API
Backend (Django REST Framework)
    ↓ SQL
Database (PostgreSQL)
```
- Frontend dan Backend terpisah sepenuhnya
- Frontend bisa dihost di domain berbeda
- Backend bisa diupdate tanpa affect frontend

#### ✅ **2. Technology Independence**
```
Frontend dapat dibangun dengan:
- React / Vue / Angular / Vanilla JS ✓
- Hosted di: Vercel, Netlify, S3, GitHub Pages ✓

Backend dapat dibangun dengan:
- Django / FastAPI / Node.js / Spring Boot ✓
- Hosted di: Heroku, PythonAnywhere, AWS, Google Cloud ✓
```

#### ✅ **3. Easy Scalability**
```
Scenario 1: Traffic Frontend tinggi
└─ Deploy frontend ke CDN global (Cloudflare, AWS CloudFront)

Scenario 2: Traffic Backend tinggi
└─ Scale backend dengan load balancer (Nginx, HAProxy)
└─ Add more servers tanpa affect frontend
```

#### ✅ **4. Development Parallelism**
```
Team 1: Frontend Development (JavaScript)
Team 2: Backend Development (Django)
Team 3: DevOps & Deployment
→ Bisa bekerja bersamaan tanpa blocking
```

#### ✅ **5. Testing Independence**
```
Frontend Testing:
- Unit tests (Jest, Mocha)
- E2E tests (Cypress, Playwright)
- Tidak perlu backend untuk testing UI

Backend Testing:
- API tests (Postman, pytest)
- Database tests
- Tidak perlu frontend untuk testing logic
```

---

## 📊 4. Arsitektur Diagram

### Decoupled Architecture - TONE SPACE

```
┌─────────────────────────────────────────────────────────────┐
│                    CLIENT LAYER                              │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │  login.html  │  │ dashboard.html│  │ booking.html │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
│  ┌────────────────────────────────────────────────────────┐  │
│  │          JavaScript (auth.js, api.js)                 │  │
│  │  • JWT Token Management                              │  │
│  │  • API Request Handling                              │  │
│  │  • Form Validation                                   │  │
│  │  • Local State Management                            │  │
│  └────────────────────────────────────────────────────────┘  │
│  ┌────────────────────────────────────────────────────────┐  │
│  │  UI Framework: TailwindCSS + DaisyUI                 │  │
│  │  • Responsive Design                                 │  │
│  │  • Dark Theme                                        │  │
│  │  • Interactive Components                           │  │
│  └────────────────────────────────────────────────────────┘  │
│                    ↓ HTTP/REST API                           │
└─────────────────────────────────────────────────────────────┘
                        ↓↑
            ┌───────────────────────┐
            │   HTTP/HTTPS          │
            │  (JSON Payload)       │
            │  JWT Authorization    │
            │  CORS Headers         │
            └───────────────────────┘
                        ↓↑
┌─────────────────────────────────────────────────────────────┐
│                  API LAYER (Backend)                         │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────┐   │
│  │         Django REST Framework                        │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────────────┐  │   │
│  │  │ Views    │  │ Serializers │ Permissions     │  │   │
│  │  │ (API)    │  │ (Validation)│ (Auth/Owner)    │  │   │
│  │  └──────────┘  └──────────┘  └──────────────────┘  │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────────────┐  │   │
│  │  │ Models   │  │ Managers │  │ Signals         │  │   │
│  │  │ (Schema) │  │ (Logic)  │  │ (Automation)    │  │   │
│  │  └──────────┘  └──────────┘  └──────────────────┘  │   │
│  └─────────────────────────────────────────────────────┘   │
│                        ↓↑                                    │
│  ┌─────────────────────────────────────────────────────┐   │
│  │          Business Logic Layer                        │   │
│  │  • Booking Processing                              │   │
│  │  • Payment Verification                            │   │
│  │  • Schedule Management                             │   │
│  │  • Availability Checking                           │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                        ↓↑
            ┌───────────────────────┐
            │   SQL Queries         │
            │  (ORM - Django ORM)   │
            └───────────────────────┘
                        ↓↑
┌─────────────────────────────────────────────────────────────┐
│               DATABASE LAYER                                 │
├─────────────────────────────────────────────────────────────┤
│  ┌────────────────┐  ┌────────────────┐  ┌─────────────┐   │
│  │  Users Table   │  │  Studios Table │  │ Booking TBL │   │
│  │  (auth_user)   │  │  (nama, lokasi)│  │  (jadwal_id)│   │
│  └────────────────┘  └────────────────┘  └─────────────┘   │
│  ┌────────────────┐  ┌────────────────┐  ┌─────────────┐   │
│  │  Jadwal Table  │  │  Pemusik Table │  │  Payment TBL│   │
│  │  (studio_fk)   │  │  (user_fk)     │  │  (booking_fk)   │
│  └────────────────┘  └────────────────┘  └─────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### Data Flow: User Booking

```
1. User Login (Decoupled)
   ┌─────────────┐
   │  login.html │ → POST /api/login/
   │  (JS)       │       ↓
   │             │ ← { access_token, refresh_token }
   │             │ → localStorage.setItem('token')
   └─────────────┘

2. Browse Studios (Decoupled)
   ┌──────────────────┐
   │ dashboard.html   │ → GET /api/studios/ (no token needed)
   │ (JS)             │       ↓
   │                  │ ← [{ id, nama, lokasi, harga }...]
   │                  │ → Display with images & hover effects
   └──────────────────┘

3. Make Booking (Decoupled)
   ┌──────────────────┐
   │ booking.html     │ → GET /api/jadwal/?studio_id=1
   │ (JS Form)        │       ↓
   │                  │ ← Filter & display available schedules
   │                  │ → POST /api/booking/
   │                  │       { jadwal_id, pemusik_id }
   │                  │       [Header: Authorization: Bearer {token}]
   │                  │       ↓
   │                  │ ← { booking_id, status: 'pending' }
   └──────────────────┘

4. Make Payment (Decoupled)
   ┌──────────────────┐
   │ payment.html     │ → POST /api/pembayaran/
   │ (JS Form)        │       { booking_id, metode, total }
   │                  │       [Header: Authorization: Bearer {token}]
   │                  │       ↓
   │                  │ ← { pembayaran_id, status: 'pending_verification' }
   └──────────────────┘
```

---

## 🔐 5. Security Architecture

### JWT Token Flow (Decoupled)
```
┌────────────┐
│ login.html │
└─────┬──────┘
      │ 1. POST username/password
      ↓
┌──────────────────┐
│ Backend API      │
│ JWT Generate     │
└─────┬────────────┘
      │ 2. Return access_token
      ↓
┌──────────────────┐
│ localStorage     │
│ token: "xyz..."  │ ← Secure on client-side
└─────┬────────────┘
      │ 3. Include token di setiap request
      ↓
┌──────────────────────────────────────┐
│ GET /api/booking/                    │
│ Headers: Authorization: Bearer xyz...│
└──────────────────────────────────────┘
```

### Production Security (Recommended)
```
Untuk Production:
1. Use httpOnly cookies (bukan localStorage)
2. HTTPS only (tidak HTTP)
3. CORS whitelist (domain tertentu saja)
4. Rate limiting (prevent brute force)
5. Input validation (both frontend & backend)
6. SQL injection prevention (ORM - Django ORM)
```

---

## 📈 6. Scalability Strategy

### Phase 1: MVP (Current)
```
┌──────────────────┐      ┌──────────────┐      ┌────────────┐
│ Static Frontend  │      │ Django       │      │ PostgreSQL │
│ (HTML/CSS/JS)    │────→ │ Single App   │────→ │ Single DB  │
│ (Vercel/Netlify) │      │ (PythonAnywhere) │ │            │
└──────────────────┘      └──────────────┘      └────────────┘
```

### Phase 2: Growing Traffic
```
┌────────────────────────┐      ┌──────────────────┐      ┌────────────┐
│ Frontend CDN           │      │ Load Balancer    │      │ PostgreSQL │
│ (Cloudflare, CF Pages) │      │ (Nginx)          │      │ (Managed)  │
└────────────────────────┘      └────┬─────────────┘      └────────────┘
                                    │
                    ┌───────────────┼───────────────┐
                    ↓               ↓               ↓
                ┌────────┐  ┌────────┐      ┌────────┐
                │Django 1│  │Django 2│      │Django 3│
                │App #1  │  │App #2  │      │App #3  │
                └────────┘  └────────┘      └────────┘
```

### Phase 3: Microservices (Future)
```
┌─────────────────┐
│ Frontend (CDN)  │
└────────┬────────┘
         │
    ┌────┴─────┬─────────┬──────────┐
    ↓          ↓         ↓          ↓
┌─────────┐ ┌──────┐ ┌────────┐ ┌────────┐
│Auth API │ │Studio│ │Booking │ │Payment │
│Service  │ │API   │ │Service │ │Service │
└─────────┘ └──────┘ └────────┘ └────────┘
    ↓          ↓         ↓          ↓
  Redis    PostgreSQL PostgreSQL PostgreSQL
  Cache    (Users)     (Bookings) (Payments)
```

---

## 💡 7. Keuntungan Decoupled Architecture untuk TONE SPACE

| Benefit | Impact |
|---------|--------|
| **Independensi Deploy** | Frontend update tanpa perlu restart backend |
| **Easy Testing** | Frontend engineer test UI tanpa setup backend |
| **Flexibility** | Bisa ganti Django dengan Node/Go tanpa affect frontend |
| **Performance** | Frontend bisa di-cache di CDN, backend di-load-balance |
| **Team Velocity** | Frontend & backend team bisa bekerja paralel |
| **Cost Effective** | Frontend bisa hosted gratis (Netlify, Vercel) |
| **Global Reach** | Frontend di edge, backend di cloud region terdekat |

---

## 🚀 8. Deployment Strategy

### Frontend Deployment Options
```
1. Vercel (Recommended)
   - git push → auto deploy
   - Free tier available
   - Global CDN included
   - Environment variables support

2. Netlify
   - Similar to Vercel
   - Good DX

3. AWS S3 + CloudFront
   - Full control
   - Pay per usage
   - Excellent performance

4. GitHub Pages
   - Free
   - Simple (no dynamic routes)
```

### Backend Deployment Options
```
1. PythonAnywhere
   - Easy for beginners
   - Good uptime
   - Limited scaling

2. Heroku (if still available)
   - Excellent DX
   - Expensive for production

3. AWS (EC2, RDS)
   - Full control
   - Complex setup
   - Scalable

4. DigitalOcean
   - Good balance
   - Affordable
   - App Platform for simple deploy

5. Railway
   - Modern platform
   - Easy Django setup
```

---

## 🎓 9. Learning Path untuk Team

### Frontend Developer
1. ✅ Vanilla JavaScript (ES6+)
2. ✅ TailwindCSS & DaisyUI
3. ✅ Fetch API & async/await
4. ✅ localStorage & JWT tokens
5. ✅ DevTools debugging

### Backend Developer
1. ✅ Django basics
2. ✅ Django REST Framework
3. ✅ Database design (PostgreSQL)
4. ✅ JWT authentication
5. ✅ API testing (pytest, Postman)

### DevOps/DevEx
1. ✅ Git & GitHub
2. ✅ CORS configuration
3. ✅ Environment variables
4. ✅ Docker (optional)
5. ✅ CI/CD pipelines

---

## 📚 10. Referensi & Resources

- [Django REST Framework Docs](https://www.django-rest-framework.org/)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [DaisyUI Components](https://daisyui.com/)
- [JWT Authentication](https://jwt.io/)
- [RESTful API Design](https://restfulapi.net/)

---

**Decoupled architecture = Flexibility + Scalability + Team Productivity** 🚀
