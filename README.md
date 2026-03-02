# 🚀 Mathesh M | Full Stack Developer Portfolio

![React](https://img.shields.io/badge/Frontend-React-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/Language-TypeScript-blue?style=for-the-badge&logo=typescript)
![Node](https://img.shields.io/badge/Backend-Node.js-green?style=for-the-badge&logo=node.js)
![Express](https://img.shields.io/badge/Framework-Express-black?style=for-the-badge&logo=express)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-green?style=for-the-badge&logo=mongodb)
![TailwindCSS](https://img.shields.io/badge/Styling-TailwindCSS-38B2AC?style=for-the-badge&logo=tailwind-css)

A modern **Full Stack Developer Portfolio** built with React, TypeScript, Tailwind CSS, and Node.js.  
Includes a fully functional contact form with backend email integration and MongoDB storage.

---

# 🌐 Live Demo

🔗 _Add your deployed link here_

---

# ✨ Features

- 🎨 Modern animated UI (Framer Motion)
- 📱 Fully responsive design
- 📂 Dynamic project showcase
- 📬 Contact form with validation
- 📧 Gmail email integration (App Password)
- 🗄 Stores messages in MongoDB
- ⚡ Clean architecture & scalable structure
- 🔐 Environment variable security
- 🧠 TypeScript (Frontend + Backend)

---

# 🛠 Tech Stack

## Frontend
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Axios
- Lucide Icons

## Backend
- Node.js
- Express.js
- TypeScript
- MongoDB (Mongoose)
- Nodemailer
- dotenv

---

# 📁 Project Structure

# 📁 Project Structure

portfolio/
│
├── client/                         # React Frontend (Vite + TypeScript)
│   │
│   ├── public/                     # Static assets
│   ├── src/
│   │   ├── components/             # Reusable UI components
│   │   ├── pages/                  # Page sections (Home, Contact, etc.)
│   │   ├── assets/                 # Images & icons
│   │   ├── App.tsx
│   │   └── main.tsx
│   │
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.js
│
├── server/                         # Backend (Node + Express + TypeScript)
│   │
│   ├── config/                     # DB & Mail configuration
│   │   ├── db.ts
│   │   └── mailer.ts
│   │
│   ├── controllers/                # Business logic
│   │   └── contact.controller.ts
│   │
│   ├── models/                     # Mongoose schemas
│   │   └── contact.model.ts
│   │
│   ├── routes/                     # Express routes
│   │   └── contact.routes.ts
│   │
│   ├── app.ts                      # Express app setup
│   ├── server.ts                   # Server entry point
│   ├── tsconfig.json
│   ├── package.json
│   └── .env
│
├── README.md                       # Main project documentation
└── .gitignore

## 🏗 Architecture Flow

```text
Frontend (React)
        ↓
Axios API Request
        ↓
Express Route
        ↓
Controller Logic
        ↓
MongoDB (Store Data)
        ↓
Nodemailer (Send Email)


---

# 🚀 Getting Started

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/your-portfolio.git
cd your-portfolio