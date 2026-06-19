# AI & Robotics Summer Workshop Landing Page & Enquiry System

A production-quality, premium, educational landing page and enrollment enquiry system designed for **RoboCamp** (Ages 8–14). Built with a modern React + Vite client interface styled with Tailwind CSS, animated with Framer Motion, and a Node/Express backend that captures student enquiry registrations and stores them in MongoDB.

---

## Tech Stack
* **Frontend:** React.js (Vite), Tailwind CSS, Axios, React Icons, Framer Motion
* **Backend:** Node.js, Express.js, MongoDB + Mongoose
* **Testing:** Postman / cURL Ready

---

## Folder Structure
```
/
├── frontend/           # React + Vite client app
│   ├── src/
│   │   ├── assets/     # Images, custom SVG graphics
│   │   ├── components/ # Reusable UI components (Button, Input, Card, Accordion)
│   │   ├── sections/   # Hero, Details, WhyJoin, Outcomes, Timeline, FAQ, Registration
│   │   ├── services/   # Axios client service helper
│   │   └── App.jsx     # App coordinator
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
├── backend/            # Express REST API server
│   ├── config/         # Database configurations
│   ├── models/         # Mongoose Enquiry schema model
│   ├── middleware/     # Validation handlers
│   ├── controllers/    # Enquiry route logic
│   ├── routes/         # Express endpoint mappings
│   ├── server.js       # Express entrypoint
│   └── package.json
└── README.md
```

---

## Environment Variables Configuration

### Backend (`/backend/.env`)
Create a `.env` file in the `backend/` folder:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/workshop
CLIENT_URL=http://localhost:5173
```

### Frontend (`/frontend/.env`)
Create a `.env` file in the `frontend/` folder:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## Installation & Running Locally

### 1. Prerequisites
- **Node.js** (v18+ recommended)
- **MongoDB** (Running locally on default port `27017` or a MongoDB Atlas URI)

### 2. Start Backend Server
```bash
cd backend
npm install
npm run dev
```
The server will boot on `http://localhost:5000` and connect to the local MongoDB database.

### 3. Start Frontend Client
```bash
cd frontend
npm install
npm run dev
```
Vite will launch the development server on `http://localhost:5173`. Open it in your web browser.

---

## API Documentation

### `POST /api/enquiry`
Submits an enrollment registration enquiry.

* **Request Body:**
  ```json
  {
    "name": "Alex Mercer",
    "email": "alex@mercer.com",
    "phone": "9876543210"
  }
  ```

* **Validations:**
  - `name`: Required, non-empty.
  - `email`: Required, valid email string format.
  - `phone`: Required, 10-digit phone number (Indian mobile range `6-9`).

* **Response Success (201 Created):**
  ```json
  {
    "success": true,
    "message": "Registration submitted successfully"
  }
  ```

* **Response Error (400 Bad Request):**
  ```json
  {
    "success": false,
    "message": "Validation failed"
  }
  ```

---

## Deployment Guide

### Frontend on Vercel
1. Install Vercel CLI or link GitHub repository to the Vercel dashboard.
2. Set the **Root Directory** as `frontend`.
3. Set the **Build Command** as `npm run build`.
4. Set the **Output Directory** as `dist`.
5. Add the environment variable:
   - `VITE_API_BASE_URL` = `<YOUR_RENDER_BACKEND_URL>/api`

### Backend on Render
1. Create a new Web Service on Render and link your GitHub repository.
2. Set the **Root Directory** as `backend`.
3. Set the **Build Command** as `npm install`.
4. Set the **Start Command** as `npm start`.
5. Add environment variables in Render settings:
   - `PORT` = `5000`
   - `MONGODB_URI` = `<YOUR_MONGODB_ATLAS_URI>`
   - `CLIENT_URL` = `<YOUR_VERCEL_FRONTEND_URL>`
