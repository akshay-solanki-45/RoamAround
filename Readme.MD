# RoamAround
Live Demo: https://roamaround.onrender.com/
RoamAround is a full-stack BnB-style listing platform. Users can browse listings, manage properties, write reviews, and sign in.

## 🚀 Features

- Browse and view property listings
- Create, read, update, and delete (CRUD) listings
- Data persistence with MongoDB
- Server-side routing and API handling with Express.js
- Responsive front end built with HTML, CSS, and EJS
- User authentication and image uploads

## 🛠️ Tech Stack

- **Frontend:** HTML, CSS, EJS
- **Backend:** Node.js 24, Express 5, Mongoose
- **Database:** MongoDB

## ⚙️ Getting Started

### Requirements

- Node.js 24.14.0 or newer in the Node 24 release line
- A MongoDB connection string
- Cloudinary credentials for listing image uploads

### Setup

```powershell
git clone https://github.com/"your-username"/RoamAround.git
Set-Location RoamAround
npm install
Copy-Item .env.example .env
```

Edit `.env` with your MongoDB, session, and Cloudinary credentials. `GEOAPIFY_API_KEY` is optional; without it, listings are saved without geocoded map coordinates.

Start the app:

```powershell
npm start
```

For development with Node's file watcher, use `npm run dev`. The app listens on port `8080` by default; set `PORT` in `.env` to override it. Open `http://localhost:8080/listings`.

## Environment variables

See `.env.example` for the required variable names and local MongoDB example.
