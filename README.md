🏏 Cricket Trials Registration Portal

A full-stack cricket trials registration platform built using React (Vite) and Node.js (Express).
Players can sign in with Google, fill out detailed cricket profiles, and submit their registration.
Admins can view all player registrations through the backend API or an optional dashboard.

🌍 Live Demo

Frontend (React + Vite): https://cricket-trails.vercel.app

Backend (Express + Render): https://cricket-trails.onrender.com

🚀 Features
🏏 Player Registration

Google OAuth 2.0 Login

Player form with:

Name, Mobile Number, Age, Height, Weight

Role (Batsman, Bowler, All-Rounder, Wicket Keeper)

Batting & Bowling Style

Matches, Runs, Wickets

Success confirmation modal

Responsive mobile-friendly design

🧑‍💼 Admin View

Fetches all registrations from /api/registrations

Displays players in a structured JSON or tabular format

Real-time updates after each submission

⚙️ Backend

Node.js + Express server

Stores data in backend/data/registrations.json

CORS enabled for both local and live frontend origins

REST endpoints:

POST /api/register → Save a player registration

GET /api/registrations → Fetch all registered players

🧩 Tech Stack
Layer	Technologies Used
Frontend	React (Vite), Axios, Tailwind CSS, @react-oauth/google
Backend	Node.js, Express, CORS, fs (File System)
Auth	Google OAuth 2.0
Hosting	Vercel (Frontend), Render (Backend)
🗂️ Folder Structure
cricket-trial-react-express/
│
├── backend/
│   ├── server.js                # Express server
│   ├── data/
│   │   └── registrations.json   # Stores all player data
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TrialForm.jsx        # Registration Form Component
│   │   │   └── AdminDashboard.jsx   # Admin View (optional)
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── vite.config.js
│   ├── package.json
│   └── index.html
│
└── README.md
