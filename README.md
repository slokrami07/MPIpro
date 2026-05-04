# Anonymous QR Ticket Machine

A full-stack web application featuring an anonymous ticket vending machine with QR-based claiming.

## Features
- **Coin Catch Game**: Canvas-based interactive game.
- **Anonymous Wallets**: UUID-linked ticket balances in MongoDB.
- **Client-Side QR**: One-time claim URLs encoded in QR codes.
- **Retro Aesthetic**: Dark arcade theme with scanlines and Syne typography.

## Setup

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env # Update MONGO_URI
npm run dev
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```

## Technology Stack
- **Frontend**: React, Vite, Axios, QRCode.
- **Backend**: Node.js, Express, Mongoose.
- **Database**: MongoDB.
