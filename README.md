# 🎓 Student Management System

A full-stack web application to manage student records — add, view, edit, delete, search and filter students by department, with a dashboard showing total and department-wise counts.

**🌐 Live Demo:** https://sakthi-student-management.netlify.app
**🔌 Live API:** https://student-management-api-0w61.onrender.com/api/students

> Note: The free backend sleeps after inactivity. The first load can take about 50 seconds to wake up. This is normal.

---

## ✨ Features

- 🏠 Home page with quick navigation
- 📊 Dashboard — total students, CSE / ECE / IT counts, recent students
- 👨‍🎓 Student CRUD — Create, Read, Update, Delete
- 🔎 Search by name, department, email or phone
- 🗂️ Filter by department
- 📱 Responsive UI for desktop, tablet and mobile

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite, React Router, Axios, CSS |
| Backend | Node.js, Express.js, REST API, CORS, dotenv |
| Database | MySQL (TiDB Cloud, MySQL-compatible) |
| Hosting (free) | Netlify (frontend) + Render (backend) + TiDB Cloud (database) |

## 🏗️ Architecture

```
User Browser
    │
    ▼
React Frontend  (Netlify)
    │  Axios HTTP requests
    ▼
Node.js + Express Backend  (Render)
    │  REST API + MySQL driver (SSL)
    ▼
MySQL Database  (TiDB Cloud)
```

## 📁 Project Structure

```
student-management-system/
├── frontend/          # React + Vite app
│   └── src/
│       ├── components/
│       ├── pages/     # Home, Dashboard, Students, AddStudent
│       ├── api.js     # API base URL
│       └── App.jsx
├── backend/           # Node.js + Express API
│   ├── config/db.js   # MySQL connection (port + SSL support)
│   ├── controllers/
│   ├── routes/
│   └── server.js
└── README.md
```

## 🗄️ Database Table

```sql
CREATE DATABASE student_management;
USE student_management;

CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    age INT NOT NULL,
    department VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    year INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Get all students |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

---

## 💻 Run Locally

```bash
git clone https://github.com/sakthi369/student-management-system.git
cd student-management-system
```

**Backend** (terminal 1):

```bash
cd backend
npm install
```

Create `backend/.env` (never upload this file to GitHub):

```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=student_management
DB_SSL=false
```

```bash
npm start        # http://localhost:5000
```

**Frontend** (terminal 2):

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
```

For local frontend development against a local backend, set `VITE_API_URL=http://localhost:5000/api` in `frontend/.env`.

---

## 🚀 Deployment Process (100% Free)

This project is deployed free of cost in 3 parts: **Database → Backend → Frontend**.
No credit card is needed. If any provider shows a paid plan or asks for a card, stop and choose the free plan only.

### Step 1 — Database: TiDB Cloud (Free)

1. Go to https://tidbcloud.com and sign up with Google/GitHub.
2. **Create Resource** → Plan: **Starter** (free) → Compatibility: **MySQL Compatible**.
3. Cloud: AWS, Region: Singapore (`ap-southeast-1`) — closest to India.
4. **Monthly Spending Limit: $0.00** — do not change this. It shows "No credit card required".
5. Name the instance (e.g. `student-db`) and click **Create**. Wait until status is **Active**.
6. Click **Connect** → **Generate Password**. Save the password safely. Note the **HOST**, **PORT (4000)** and **USERNAME**.
7. Open **SQL Editor** and run the database + table SQL from the Database Table section above (run `CREATE DATABASE` first, then the rest).

### Step 2 — Backend: Render (Free)

1. Go to https://render.com and sign up with GitHub.
2. **New → Web Service** → connect GitHub → select this repository.
3. Settings:
   - Name: `student-management-api`
   - Language: Node, Branch: `main`
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - **Compute: $0/month Free** ⚠️ Render preselects a paid $7 plan — change it to Free before deploying.
4. Add Environment Variables (values from TiDB Connect page):

   | Key | Value |
   |---|---|
   | `DB_HOST` | your TiDB host, e.g. `gateway01.ap-southeast-1.prod.aws.tidbcloud.com` |
   | `DB_PORT` | `4000` |
   | `DB_USER` | your TiDB username |
   | `DB_PASSWORD` | your TiDB password |
   | `DB_NAME` | `student_management` |
   | `DB_SSL` | `true` |

   ⚠️ Type the real values, not placeholder words. A wrong `DB_HOST` gives `getaddrinfo ENOTFOUND` in the logs.
5. Click **Deploy web service**. In Logs you should see `Database connected successfully` and `Your service is live`.
6. Test the API: open `https://<your-service>.onrender.com/api/students` — it should return JSON.

> The backend code reads `DB_PORT` and `DB_SSL` from the environment, because TiDB needs port 4000 with SSL. Local MySQL uses port 3306 without SSL.

### Step 3 — Frontend: Netlify (Free)

1. First point the frontend to the live backend. In `frontend/src/api.js` the base URL comes from `VITE_API_URL`, with the Render API URL as fallback — update the fallback if your Render URL is different.
2. Go to https://netlify.com and sign up with GitHub.
3. **Add new site → Import an existing project** → select this repository.
4. Build settings:
   - Branch: `main`
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `frontend/dist`
5. Click **Deploy**. Your site goes live at `https://<project-name>.netlify.app`.

### Step 4 — Test the Live App

1. Open the Netlify URL (first load may take ~50 seconds while Render wakes up).
2. Add a student → check it appears in Students list and Dashboard counts.
3. Search and department filter.
4. Edit a student and save.
5. Delete a student and confirm.

### Free Plan Limits

- **Render Free:** service sleeps after inactivity; first request after sleep is slow (~50s).
- **TiDB Starter:** free tier with $0 spending limit; keep the limit at $0 so you are never charged.
- **Netlify Free:** enough bandwidth/build minutes for a personal project.

---

## 👨‍💻 Author

**Sakthi S** — B.E. Computer Science and Engineering (2027), Meenakshi College of Engineering

- GitHub: https://github.com/sakthi369
- LinkedIn: https://www.linkedin.com/in/sakthi-s-python-developer/

#BuildWithSakthi
