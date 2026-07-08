🔗 Live Demo: [Link-Paste-Here]
# 📌 Digital Notice Board

![Next.js](https://img.shields.io/badge/Next.js-black?logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-38B2AC?logo=tailwind-css)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?logo=postgresql)

A professional, full-stack Notice Board application built for managing organizational announcements with a modern, minimalist interface.

---

## 🚀 Features
* **Real-time CRUD**: Seamlessly Post, Edit, and Delete notices.
* **Urgency Tagging**: High-priority notices highlighted with red indicators.
* **Category Sorting**: Filter notices by Academic, Exam, Event, or General categories.
* **Custom Modals**: Intuitive popup forms and custom delete confirmations.

---

## 🛠️ Tech Stack
* **Frontend**: Next.js, React, Tailwind CSS
* **Backend**: Next.js API Routes, Prisma ORM
* **Database**: PostgreSQL (Neon DB)

---

## 📋 Quick Start

1. **Clone the repo:**
   ```bash
   git clone [https://github.com/amitmishra10/Notice-Board.git](https://github.com/amitmishra10/Notice-Board.git)

2. **Install dependencies:**
```bash
npm install

3. **Setup Environment:**
    Create a .env file in the root directory and add your DATABASE_URL:
    DATABASE_URL="your_neon_db_connection_string"

4. **Push Database Schema:**
```bash
npx prisma db push

5. **Run the server:**
``bash
npm run dev