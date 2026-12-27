# 🏥 MediCare Connect

### Hospital Appointment & Healthcare Management System
<br>


---

## 📋 Overview

MediCare Connect is a full-stack healthcare management platform built to bridge the gap between patients, doctors, and hospital administrators through a single, centralized digital ecosystem. In traditional healthcare systems, patients often struggle with long waiting times, manual paperwork, and poor communication with providers — MediCare Connect solves this by digitizing the entire appointment lifecycle, from doctor discovery to consultation and payment.

The platform is built around three distinct, role-based experiences. **Patients** can create an account, search and filter doctors by specialization, book appointments, pay consultation fees securely online, track their appointment history, and leave reviews. **Doctors** can build a professional profile, manage their availability and schedules, accept or reject incoming appointment requests, and issue digital prescriptions once a consultation is marked complete. **Administrators** oversee the entire ecosystem — verifying doctor credentials, managing users, monitoring appointments and payments, and tracking platform-wide analytics through visual dashboards.

Every part of the system is designed with real-world hospital workflows in mind: secure authentication, protected routes, role-based authorization, and a responsive interface that works seamlessly across mobile, tablet, and desktop.
<br>


---


## 🎯 About the Project

MediCare Connect was built as a comprehensive assignment project simulating a production-grade healthcare SaaS platform. Beyond the core booking flow, the system implements a full suite of real-world features:

**🔐 Authentication & Security**
- Email/password and Google login, backed by JWT-based authentication
- Strong password validation and role-based route protection on both client and server
- Verified/unverified doctor status, controlled entirely by admin approval

**📅 Smart Appointment System**
- Advanced doctor search by name and specialization, with sorting by consultation fee, experience, and rating
- Paginated doctor listings for smooth browsing at scale
- Full appointment lifecycle: booking → payment → doctor acceptance → consultation → prescription

**💳 Integrated Payments**
- Stripe-powered payment gateway requiring fee payment before appointment confirmation
- Persistent payment status tracking and transaction history for both patients and admins

**📊 Data-Driven Dashboards**
- Patient dashboard with upcoming appointments, payment history, and favorite doctors
- Doctor dashboard with schedule management, appointment requests, and prescription tools
- Admin dashboard with Recharts-powered analytics covering doctor performance, patient volume, and platform-wide statistics

**🎨 Design & Experience**
- A modern, healthcare-themed UI built with an original, unique design (not modeled after any existing template)
- Framer Motion animations across key sections for a polished, dynamic feel
- Dedicated loading states for route transitions, data fetching, and dashboard views, plus a custom 404 error page

This project reflects six structured MongoDB collections (Users, Doctors, Appointments, Reviews, Payments, and Prescriptions) working together behind a secure Express.js/Node.js API layer, with strict validation, protected endpoints, and zero tolerance for CORS, 404, or deployment errors in production.
<br>


---

## 🌐 Live Site

🔗 [Live Site Link](#) ←  https://medicare-client-woad.vercel.app

---

## 📁 GitHub Repositories

| Repo | Link |
|------|------|
| Client (Frontend) | [https://github.com/Sumaiya2209/medicare-client](#) |
| Server (Backend) | [https://github.com/Sumaiya2209/medicare-server](#) |

---

## ✨ Features

### 👤 Patient
- Register & Login (Email/Password + Google)
- Search & filter doctors by name, specialization, fee, rating
- Book appointments with available time slots
- Pay consultation fees via Stripe
- View appointment history (cancel & reschedule)
- Write, edit & delete reviews
- View payment history

### 🩺 Doctor
- Professional profile management
- Manage available days & time slots
- Accept, reject & complete appointment requests
- Create & update prescriptions
- Dashboard with patient statistics

### 🛡️ Admin
- Verify & reject doctor registrations
- Manage all users (suspend/delete)
- Monitor all appointments
- View payment records
- Analytics dashboard with Recharts

---

## 🛠️ Tech Stack

### Frontend
| Technology | Usage |
|------------|-------|
| Next.js 15 (App Router) | Framework |
| Tailwind CSS | Styling |
| HeroUI v3 | UI Components |
| Framer Motion | Animations |
| Recharts | Analytics charts |
| Stripe.js | Payment UI |
| next-themes | Dark/Light toggle |

### Backend
| Technology | Usage |
|------------|-------|
| Node.js + Express.js | Server |
| MongoDB Atlas | Database |
| JWT (via Better Auth) | Authentication |
| Stripe | Payment processing |
| cookie-parser | Cookie handling |

### Authentication
| Technology | Usage |
|------------|-------|
| Better Auth | Auth system |
| JWT Tokens | Session management |
| Role-based access | Patient / Doctor / Admin |

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- Stripe account

### Clone the repositories

```bash
# Client
git clone <client-repo-url>
cd medicare-client
npm install

# Server
git clone <server-repo-url>
cd medicare-server
npm install
```

### Client `.env.local`

```env
NEXT_PUBLIC_AUTH_URL=http://localhost:5000
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxx
BETTER_AUTH_SECRET=your-secret
BETTER_AUTH_URL=http://localhost:3000
MONGODB_URL=your-mongodb-url
DATABASE_NAME=medicare_connect
```

### Server `.env`

```env
MONGODB_URL=your-mongodb-url
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxx
BETTER_AUTH_URL=http://localhost:3000
FRONTEND_URL=http://localhost:3000
PORT=5000
```

### Run locally

```bash
# Server
cd medicare-server
nodemon index.js

# Client
cd medicare-client
npm run dev
```

---

## 🔐 JWT Token Verification (Challenge 3)

### How it works

```
1. User logs in via Better Auth
2. Better Auth creates a session & stores JWT in an HTTP-only cookie
3. Client sends requests with credentials: "include"
4. Server middleware reads the cookie and calls Better Auth's session endpoint
5. If session is valid → request proceeds
6. If invalid → 401 Unauthorized returned
```

### Middleware Implementation

**`middleware/verifyToken.js`**

```js
const verifyToken = async (req, res, next) => {
  try {
    const response = await fetch(
      `${process.env.BETTER_AUTH_URL}/api/auth/get-session`,
      {
        headers: { cookie: req.headers.cookie || "" },
      }
    );
    const session = await response.json();
    if (!session?.user) {
      return res.status(401).send({ message: "Unauthorized" });
    }
    req.user = session.user;
    next();
  } catch (err) {
    res.status(401).send({ message: "Unauthorized" });
  }
};
```

**`middleware/verifyRole.js`**

```js
const verifyRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user?.role)) {
      return res.status(403).send({ message: "Forbidden" });
    }
    next();
  };
};
```

### Protected Routes

| Route | Protection |
|-------|------------|
| `POST /api/appointments` | `verifyToken` — logged in users only |
| `GET /api/appointments/patient/:id` | `verifyToken` — patients only |
| `PATCH /api/appointments/:id/status` | `verifyToken` — doctors only |
| `GET /api/admin/users` | `verifyToken` + `verifyRole("admin")` |
| `DELETE /api/admin/users/:id` | `verifyToken` + `verifyRole("admin")` |
| `PATCH /api/admin/doctors/:id/verify` | `verifyToken` + `verifyRole("admin")` |
| `GET /api/payments/patient/:id` | `verifyToken` |
| `POST /api/payments/create-intent` | `verifyToken` |

### Role-Based Authorization

```
Patient  → can book appointments, make payments, write reviews
Doctor   → can manage schedule, accept/reject appointments
Admin    → can verify doctors, manage users, view all data
```

---

## 💳 Payment Flow (Stripe)

```
1. Patient books appointment
2. Redirected to /payment/[appointmentId]
3. Stripe PaymentIntent created on server
4. Patient enters card details (test: 4242 4242 4242 4242)
5. Payment confirmed → appointmentStatus: "confirmed", paymentStatus: "paid"
6. Transaction ID saved to database
```

---

## 📊 Database Collections

| Collection | Purpose |
|------------|---------|
| `user` | All users (patient, doctor, admin) |
| `doctor` | Doctor profiles & availability |
| `appointments` | Appointment bookings |
| `reviews` | Patient reviews |
| `payments` | Payment records (via appointments) |

---

## 📱 Pages

### Public Pages
- `/` — Home (Featured Doctors, Stats, Specializations, Testimonials)
- `/find-doctors` — Search & filter doctors
- `/find-doctors/[id]` — Doctor details + Booking form
- `/about` — About Us
- `/contact` — Contact Us
- `/login` — Login
- `/register` — Register

### Private Pages
- `/dashboard/patient/overview` — Patient dashboard
- `/dashboard/patient/appointment` — My Appointments
- `/dashboard/patient/payment-history` — Payment History
- `/dashboard/patient/reviews` — My Reviews
- `/dashboard/doctor/overview` — Doctor dashboard
- `/dashboard/doctor/appointments` — Appointment Requests
- `/dashboard/doctor/profile` — Profile Management
- `/dashboard/admin/overview` — Admin Analytics
- `/dashboard/admin/users` — Manage Users
- `/dashboard/admin/doctors` — Manage Doctors
- `/dashboard/admin/appointments` — All Appointments
- `/payment/[appointmentId]` — Stripe Payment

---

## 🎨 Optional Features Implemented

- ✅ **Dark/Light Theme Toggle** — via `next-themes`
- ✅ **Layout Change** — Grid/List toggle on Find Doctors page

---

## 🚢 Deployment

- Client deployed on **Vercel**
- Server deployed on **Render** / **Railway**
- MongoDB hosted on **MongoDB Atlas**

### Production Environment Variables
Make sure to set all `.env` variables in your deployment platform.

---

## 👩‍💻 Developer

**Jannat** — Web Technologies Course, Assignment 10

Student ID: `0562320005101030`
