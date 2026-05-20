# 🏥 HalalMedi — Super Admin Control & Hospital Management Platform

A full-stack healthcare coordination platform built with **React + Vite** (frontend) and **Node.js + Express + MongoDB** (backend). The system enables patient inquiry management, hospital assignment workflows, and role-based access across multiple portals.

---

## 🌐 Architecture

```
┌──────────────────────────────────────────────────────────┐
│                      FRONTEND (React + Vite)             │
│                                                          │
│  ┌─────────────┐  ┌─────────────────┐  ┌──────────────┐ │
│  │ Patient Form │  │ Super Admin     │  │ Hospital     │ │
│  │ (Public)     │  │ Portal (:3000)  │  │ Portal       │ │
│  │ /submit-     │  │ /admin-login    │  │ /hospital/   │ │
│  │  inquiry     │  │ Dashboard,      │  │  login       │ │
│  │              │  │ Inquiries,      │  │  dashboard   │ │
│  │              │  │ Approvals       │  │  inquiries   │ │
│  └──────┬───────┘  └───────┬─────────┘  └──────┬───────┘ │
│         │                  │                   │         │
└─────────┼──────────────────┼───────────────────┼─────────┘
          │                  │                   │
          ▼                  ▼                   ▼
┌──────────────────────────────────────────────────────────┐
│                BACKEND API (Express :5001)                │
│                                                          │
│  POST /api/public/submit-inquiry                         │
│  POST /api/admin/login  ·  POST /api/admin/register      │
│  GET  /api/admin/inquiries  ·  GET /api/admin/hospitals   │
│  POST /api/admin/assign/:id                              │
│  POST /api/hospital/login  ·  POST /api/hospital/register│
│  GET  /api/hospital/inquiries                            │
│                                                          │
└──────────────────────┬───────────────────────────────────┘
                       │
                       ▼
              ┌─────────────────┐
              │  MongoDB Atlas  │
              │  (halalmedi DB) │
              └─────────────────┘
```

---

## ✨ Features

### 👨‍💼 Super Admin Portal (Port 3000)
- **Dashboard** — Real-time stats, activity charts, recent inquiries (all from DB)
- **All Inquiries** — View patient details, filter by status, assign to hospitals
- **Pending Approvals** — Review hospital change requests
- **Audit Logs** — Track admin actions
- **Account Management** — Register new Super Admin accounts

### 🏥 Hospital Portal
- **Register Hospital** — Create hospital account with name, city, country
- **Hospital Dashboard** — View assigned patient inquiries with stats
- **View Patient Details** — Full modal with patient info, condition, message

### 🧑‍⚕️ Patient Portal
- **Submit Inquiry** — Public form for patients to submit medical inquiries
- Inquiries flow: `Patient → Super Admin → Assigned Hospital`

### 🔐 Authentication & Security
- JWT-based auth with **2-hour session expiry**
- Role-based access control: `SUPER_ADMIN` and `HOSPITAL_ADMIN`
- Secure password hashing with bcrypt
- Protected routes with automatic redirect on token expiry

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18+
- **npm** v9+
- **MongoDB Atlas** account (or local MongoDB)

### 1. Clone the repository
```bash
git clone https://github.com/hariprasanna939-hue/Halal-Medical---Super-Admin-Control.git
cd Halal-Medical---Super-Admin-Control
```

### 2. Install dependencies
```bash
# Frontend
npm install

# Backend
cd backend && npm install
```

### 3. Configure environment variables

Create `backend/.env`:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/halalmedi
PORT=5001
JWT_SECRET=your_jwt_secret_here
```

### 4. Seed the Super Admin account
```bash
cd backend && node scripts/seedAdmin.js
```
Default credentials: `admin@halalmedical.com` / `Password123!`

### 5. Start all services

You need **3 terminals** running simultaneously:

```bash
# Terminal 1 — Backend API (Port 5001)
cd backend && npm run dev

# Terminal 2 — Main App (Port 8080)
npm run dev

# Terminal 3 — Super Admin Portal (Port 3000)
npm run dev:admin
```

---

## 📁 Project Structure

```
├── src/                        # Frontend (React + Vite)
│   ├── pages/
│   │   ├── Login.tsx           # Super Admin login/register
│   │   ├── HospitalLogin.tsx   # Hospital login/register
│   │   ├── HospitalDashboard.tsx # Hospital inquiry dashboard
│   │   ├── DashboardPage.tsx   # Admin dashboard (live data)
│   │   ├── InquiriesPage.tsx   # View & assign inquiries
│   │   ├── ApprovalsPage.tsx   # Change request approvals
│   │   ├── PatientInquiry.tsx  # Public inquiry form
│   │   └── ...
│   ├── services/
│   │   ├── adminAuth.ts        # Admin auth service
│   │   ├── adminAPI.ts         # Admin API calls
│   │   ├── hospitalAuth.ts     # Hospital auth service
│   │   └── hospitalAPI.ts      # Hospital API calls
│   ├── lib/
│   │   └── api.ts              # Shared API helper with 401 redirect
│   └── components/
│       ├── ProtectedRoute.tsx   # Role-based route guard
│       ├── AppSidebar.tsx       # Admin sidebar navigation
│       ├── TopBar.tsx           # Top search bar
│       └── ...
│
├── backend/                    # Backend (Node.js + Express)
│   ├── src/
│   │   ├── server.js           # Entry point, MongoDB connection
│   │   ├── app.js              # Express middleware & routes
│   │   ├── controllers/
│   │   │   ├── authController.js        # Admin login/register
│   │   │   ├── hospitalAuthController.js # Hospital login/register
│   │   │   ├── inquiryController.js     # Inquiry CRUD & assignment
│   │   │   ├── adminActionController.js # Change request management
│   │   │   └── changeRequestController.js
│   │   ├── models/
│   │   │   ├── User.js          # Super Admin user model
│   │   │   ├── Hospital.js      # Hospital model
│   │   │   ├── HospitalUser.js  # Hospital admin user model
│   │   │   └── Inquiry.js       # Patient inquiry model
│   │   ├── routes/
│   │   │   ├── adminRoutes.js   # /api/admin/* routes
│   │   │   ├── hospitalRoutes.js # /api/hospital/* routes
│   │   │   └── publicRoutes.js  # /api/public/* routes
│   │   ├── middleware/
│   │   │   └── authMiddleware.js # JWT verify, role guards
│   │   └── utils/
│   │       ├── jwt.js           # Token generation (2hr expiry)
│   │       └── hash.js          # bcrypt password utilities
│   └── scripts/
│       └── seedAdmin.js         # Database seeding script
│
├── package.json                # Frontend scripts
└── README.md
```

---

## 🔄 Inquiry Workflow

```
1. Patient submits inquiry     →  POST /api/public/submit-inquiry
                                  Status: "new"

2. Super Admin views all       →  GET /api/admin/inquiries
   inquiries in dashboard

3. Super Admin assigns to      →  POST /api/admin/assign/:id
   a hospital                     Status: "assigned"

4. Hospital sees assigned      →  GET /api/hospital/inquiries
   inquiries in their portal      (filtered by hospitalId)
```

---

## 🔗 API Endpoints

### Public
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/public/submit-inquiry` | Submit patient inquiry |

### Super Admin (`/api/admin`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/login` | Admin login |
| POST | `/register` | Create admin account |
| GET | `/inquiries` | List all inquiries |
| POST | `/assign/:id` | Assign inquiry to hospital |
| GET | `/hospitals` | List registered hospitals |
| GET | `/change-requests` | List change requests |
| POST | `/approve/:id` | Approve change request |
| POST | `/reject/:id` | Reject change request |

### Hospital (`/api/hospital`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/login` | Hospital login |
| POST | `/register` | Register hospital account |
| GET | `/inquiries` | Get assigned inquiries |
| POST | `/change-request` | Submit change request |
| GET | `/change-requests` | Get own change requests |

---

## 🧪 Test Credentials

| Portal | Credentials |
|--------|------------|
| **Super Admin** | Email: `admin@halalmedical.com` · Password: `Password123!` |
| **Hospital** | Mobile: `1234567890` · Password: `Hospital123!` |

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, TypeScript, Framer Motion, Recharts, Lucide Icons |
| Backend | Node.js, Express, Mongoose |
| Database | MongoDB Atlas |
| Auth | JWT (jsonwebtoken), bcrypt |
| Styling | Tailwind CSS, Custom glass-morphism design system |

---

## 📄 License

This project is proprietary software developed for HalalMedi Healthcare Solutions.
