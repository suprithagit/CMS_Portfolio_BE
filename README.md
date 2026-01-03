# ⚙️ Portfolio CMS Backend

🚀 A scalable and production-ready backend for the Portfolio CMS, built with Express.js and Supabase, providing secure REST APIs for managing portfolio content, authentication, media uploads, and admin workflows.

---

## 🌐 Live App

https://cmsbackend-arlh.onrender.com/api

---

## 📌 Overview

This backend powers the Portfolio Admin CMS, handling authentication, content management, file uploads, and email notifications. It follows clean architecture principles, supports role-based access control, and is designed to integrate seamlessly with modern frontend applications.

---

## ✨ Key Features

- 🔐 JWT-based authentication with access & refresh tokens  
- 🧑‍💼 Role-based admin authorization  
- 🗂️ Portfolio content management (About, Skills, Projects, Experience, etc.)  
- 📤 File & media uploads with static serving  
- ✉️ Email notifications support  
- 🧩 Modular Express architecture  
- 🛡️ Secure server-only Supabase service role usage  

---

## 🧰 Tech Stack

- 🟢 Node.js  
- 🚏 Express.js  
- 🗄️ Supabase (PostgreSQL)  
- 🔐 JWT Authentication  
- 📦 Multer (File Uploads)  
- ✉️ Email Service (SMTP-based)  

---

## 📋 Prerequisites

- Node.js v16+ (v18+ recommended)  
- npm  
- Supabase project (API URL & keys)  

---

## 🚀 Installation

1️⃣ Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

2️⃣ Create environment file from the example:

```bash
cp .env.example .env
```

3️⃣ Update the environment variables in `.env` with your Supabase credentials and secrets.

---

## 🔐 Environment Configuration

Set the following variables in your `.env` file:

```env
PORT=5000
NODE_ENV=development

SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

JWT_SECRET=your_jwt_secret
REFRESH_SECRET=your_refresh_token_secret

EMAIL_SERVICE=your_email_service
EMAIL_USER=your_email_user
EMAIL_PASSWORD=your_email_password

UPLOAD_DIR=./uploads
```

⚠️ Do NOT commit `.env` to source control.  
⚠️ Keep `SUPABASE_SERVICE_ROLE_KEY` server-only.

---

## ▶️ Running the Server

Start the development server:

```bash
npm run dev
```

The API will be available at:

```
http://localhost:5000/api
```

---

## 📜 NPM Scripts

- `npm run dev` — Start server with nodemon  
- `npm start` — Run production server  

---

## 🔑 API Overview

All endpoints are prefixed with `/api`.

### 🔐 Authentication
- `/api/auth/login`
- `/api/auth/refresh`
- `/api/auth/logout`

### 🌍 Public Endpoints
- `/api/about`
- `/api/skills`
- `/api/projects`
- `/api/experience`
- `/api/services`
- `/api/testimonials`
- `/api/media`

### 🛡️ Admin Endpoints (JWT + Admin Role Required)
- Create / Update / Delete portfolio content
- View and manage contact messages
- Upload and manage media files

---

## 🗂️ Project Structure

- `src/`
  - `config/` — Supabase client & initialization
  - `controllers/` — Request handlers
  - `routes/` — Express routes
  - `middleware/` — Auth & role checks
  - `utils/` — Email, upload, helpers
- `uploads/` — Local media storage (served at `/uploads`)
- `.env.example` — Environment template
- `package.json` — Scripts & dependencies

---

## 🗄️ Supabase Initialization (Optional)

To verify or initialize required tables:

1️⃣ Ensure Supabase variables are set in `.env`  
2️⃣ Run:

```bash
node src/config/initDB.js
```

This script checks required tables and prints setup guidance.

---

## 📝 Notes

- 🔒 Secrets must never be committed  
- 🧠 Designed to support multiple frontend clients  
- 📦 Easily extendable with new resources  
- ☁️ Production-ready with environment-based configs  
- 🚫 User Registration is disabled: This backend does not support public user registration. Admin users must be created manually in Supabase, and only login functionality is available within the application.

---

## 👩‍💻 Author

**Supritha RP**  

