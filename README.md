
# Vue 3 + TypeScript + Node.js (Groq API Integration)

This repository contains both **frontend (Vue 3 + TypeScript)** and **backend (Node.js + Express)** setup for integrating with **Groq API**.

---

## 🚀 Features
- Vue 3 + TypeScript frontend
- Node.js + Express backend
- Proxy API to handle CORS
- Integrated with Groq API
- Answers only **Vue.js-related queries**

---

## 📂 Project Structure
- `backend/` → Node.js + Express server
- `frontend/` → Vue 3 + TypeScript application
- `README.md` → Documentation

---

## ⚙️ Backend Setup (Node.js + Express)
1. Navigate to the backend folder.
2. Install dependencies with npm.
3. Create an `.env` file with your **Groq API key**.
4. Start the backend server.

---

## 🎨 Frontend Setup (Vue 3 + TypeScript)
1. Navigate to the frontend folder.
2. Create a Vue 3 + TypeScript project using Vite.
3. Install required dependencies (like axios).
4. Run the frontend development server.

---

## 🔗 How It Works
- The **frontend** sends requests to `http://localhost:5000/api/ask`.
- The **backend** forwards those requests to the Groq API.
- The **Groq API** responds and the backend sends results back to the frontend.

---

## 🛠 Troubleshooting
- If you see a **CORS error**, make sure the frontend calls the backend API instead of Groq directly.
- Ensure the backend is running before using the frontend.
- Replace `GROQ_API_KEY` in `.env` with a valid key.

---

## ✅ Tech Stack
- **Frontend:** Vue 3, TypeScript, Vite, Axios
- **Backend:** Node.js, Express, Axios, Dotenv, CORS
- **AI API:** Groq (`llama-3.1-8b-instant`)

---

## 👨‍💻 Author
Built by **Safi Ullah** 🚀  
Focused on Vue.js Development 💚
