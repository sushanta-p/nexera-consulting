# 🌐 Nexera Consulting — Full Stack Website

A professional study-abroad consulting website with a **Next.js 14 frontend**, **Node.js/Express backend**, **PostgreSQL database**, and a fully functional **Admin Panel**.

---

## 📁 Project Structure

```
nexera/
├── backend/          ← Node.js + Express API
└── frontend/         ← Next.js 14 + Tailwind CSS
```

---

## 🛠️ Prerequisites

Install these **before** starting (if not already installed):

| Tool        | Download Link                              | Verify with        |
|-------------|--------------------------------------------|--------------------|
| Node.js 18+ | https://nodejs.org                         | `node -v`          |
| npm 9+      | Comes with Node.js                         | `npm -v`           |
| PostgreSQL   | https://www.postgresql.org/download/       | `psql --version`   |

> **VSCode users:** Open the `nexera` folder in VSCode, then use the built-in terminal (`Ctrl+`` ` ``) for all commands.

---

## 🗄️ Step 1 — Set Up PostgreSQL Database

### Option A: Using pgAdmin (GUI — Recommended for beginners)
1. Open **pgAdmin** (installed with PostgreSQL)
2. Right-click **Databases** → **Create** → **Database**
3. Name it: `nexera_db` → Click **Save**

### Option B: Using psql (terminal)
```bash
psql -U postgres
CREATE DATABASE nexera_db;
\q
```

---

## ⚙️ Step 2 — Configure the Backend

Open a terminal in VSCode (`Ctrl+`` ` ``):

```bash
# Navigate to backend folder
cd nexera/backend

# Install dependencies
npm install

# Create your .env file
copy .env.example .env        # Windows
# OR
cp .env.example .env          # Mac/Linux
```

Now **open `.env`** and update these values:

```env
PORT=5000
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/nexera_db
JWT_SECRET=any_long_random_string_here
FRONTEND_URL=http://localhost:3000
```

> ⚠️ Replace `YOUR_PASSWORD` with your actual PostgreSQL password.

### Initialize the database (creates tables + seed data):
```bash
npm run db:init
```

You should see:
```
✅ Database initialized successfully!
📧 Admin login: admin@nexera.com / admin123
```

### Start the backend server:
```bash
npm run dev
```

Backend runs on: **http://localhost:5000**

---

## 🖥️ Step 3 — Configure the Frontend

Open a **new terminal** in VSCode (`Ctrl+Shift+5` to split):

```bash
# Navigate to frontend folder
cd nexera/frontend

# Install dependencies
npm install

# Create your .env.local file
copy .env.local.example .env.local        # Windows
# OR
cp .env.local.example .env.local          # Mac/Linux
```

The default `.env.local` content is already correct:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Start the frontend:
```bash
npm run dev
```

Frontend runs on: **http://localhost:3000**

---

## 🚀 You're Live!

| Page              | URL                                   |
|-------------------|---------------------------------------|
| 🏠 Home           | http://localhost:3000                 |
| 📋 Services       | http://localhost:3000/services        |
| ℹ️ About          | http://localhost:3000/about           |
| 📞 Contact        | http://localhost:3000/contact         |
| 🔐 Admin Login    | http://localhost:3000/admin/login     |
| 📊 Admin Dashboard| http://localhost:3000/admin/dashboard |

**Default Admin Credentials:**
- Email: `admin@nexera.com`
- Password: `admin123`

> ⚠️ Change your password immediately after first login via Admin → Settings.

---

## 🎛️ Admin Panel Features

| Section       | What You Can Do                                      |
|---------------|------------------------------------------------------|
| Dashboard     | View inquiry stats, recent submissions               |
| Inquiries     | View, filter by status, update status, add notes, delete |
| Testimonials  | Add/edit/delete student testimonials, toggle featured |
| Services      | Add/edit/delete services shown on website            |
| Destinations  | Add/edit/delete study destinations                   |
| Settings      | Update contact info, hero text, change password      |

---

## 🏗️ Production Build

When ready to deploy:

```bash
# Backend — just run with Node:
cd backend
node src/server.js

# Frontend — build first:
cd frontend
npm run build
npm start
```

---

## 📦 Tech Stack

| Layer     | Technology                         |
|-----------|------------------------------------|
| Frontend  | Next.js 14, TypeScript, Tailwind CSS |
| Backend   | Node.js, Express.js                |
| Database  | PostgreSQL                         |
| Auth      | JWT (JSON Web Tokens)              |
| Styling   | Tailwind CSS, Google Fonts         |
| Icons     | Lucide React                       |
| Toasts    | React Hot Toast                    |

---

## 🐛 Common Issues

**"Cannot connect to database"**
→ Make sure PostgreSQL is running. On Windows: Services → PostgreSQL → Start

**"Port already in use"**
→ Change `PORT=5001` in `backend/.env`

**"Module not found"**
→ Run `npm install` inside both `backend/` and `frontend/` folders

**Admin panel shows blank / redirects to login**
→ Make sure backend is running on port 5000 before opening the frontend

---

## 📧 Support

Built for **Nexera Consulting** — edit content via the Admin Panel or directly in the source files.
