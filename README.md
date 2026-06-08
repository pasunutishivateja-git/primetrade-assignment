# Primetrade Backend Assignment - Shiva Teja

A full-stack application demonstrating JWT authentication, role-based access, and CRUD APIs.

## Tech Stack
* **Backend:** Node.js, Express, MongoDB, JWT, bcrypt
* **Frontend:** React, Vite, Axios, React Router

## How to Run the App

### 1. Start the Backend
1. Open a terminal and navigate to `primetrade-backend`
2. Run `npm install`
3. Make sure you have a `.env` file with `MONGO_URI` and `JWT_SECRET`
4. Run `npm run dev` (Server starts on Port 5000)

### 2. Start the Frontend
1. Open a second terminal and navigate to `primetrade-frontend`
2. Run `npm install`
3. Run `npm run dev`
4. Open the localhost link provided by Vite in your browser.

## Features
* Secure password hashing with bcrypt.
* JWT generation and validation middleware.
* Users can only access their own tasks; Admins can access all.