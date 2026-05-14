# Odd Giraffe Replica — Semester 4 Project

A high-fidelity replica of the [Odd Giraffe](https://oddgiraffe.com/) website, built as a full-stack web application. This project demonstrates modern web development practices, focusing on performance, security, and a premium user experience.

---

## 🚀 Enhanced Version (V2)
This repository is the **enhanced and secured version** of the original project. The previous repository was deprecated and deleted to ensure total data privacy and to implement professional-grade security standards.

### Key Enhancements:
- **🔐 Advanced Security**:
  - Integrated **Helmet.js** for secure HTTP headers (XSS protection, Clickjacking prevention, etc.).
  - Implemented **Express Rate Limit** to protect the API from brute-force and DDoS attacks.
  - Password hashing using **Bcrypt.js** and secure JWT-based authentication.
- **🛠️ Production Readiness**:
  - Removed all hardcoded URLs and secrets.
  - Full environment variable support (`.env`) for both Frontend and Backend.
  - Configured professional `.gitignore` to prevent accidental leaks of sensitive data.
- **🧹 Clean Architecture**:
  - Scrubbed Git history for a fresh, professional start.
  - Modularized controllers and routes for better scalability.

---

## 🛠️ Technology Stack

### Backend
- **Node.js & Express**: Core server framework.
- **MongoDB & Mongoose**: Database for users, orders, and newsletters.
- **Nodemailer**: Automated email system for order verification and security alerts.
- **JWT**: Secure authentication and session management.

### Frontend
- **React & Vite**: Fast, modern frontend development.
- **Tailwind CSS**: Premium, responsive styling.
- **Axios**: Configured with interceptors for clean API communication.

---

## 📂 Project Structure
- `/client`: React frontend application.
- `/backend`: Node.js server and API logic.
- `/power bi`: (Local Only) Analytics and data visualization (Ignored in Git for privacy).

---

## ⚙️ Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/neavpanjwani99/Odd_Giraffe-replica-.git
   ```

2. **Backend Setup**:
   - Navigate to `/backend`
   - Run `npm install`
   - Create a `.env` file with: `PORT`, `MONGO_URI`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `EMAIL_USER`, `EMAIL_PASS`, `FRONTEND_URL`, `BACKEND_URL`.

3. **Frontend Setup**:
   - Navigate to `/client`
   - Run `npm install`
   - Create a `.env` file with: `VITE_API_BASE_URL`.

4. **Run Development Mode**:
   - Backend: `npm run dev`
   - Frontend: `npm run dev`

---

## 📄 License
This project is for educational purposes as part of a Semester 4 project.
Developed by **Neav Panjwani**.
