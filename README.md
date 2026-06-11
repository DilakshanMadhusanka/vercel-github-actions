# Production Task Manager

## Stack
- React + Vite
- Express.js
- MongoDB Atlas
- JWT Authentication
- GitHub Actions
- Vercel Deployment

## Backend
cd server
npm install
cp .env.example .env

## Frontend
cd client
npm install
npm run dev

## Environment Variables

Server:
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret
PORT=5000

Client:
VITE_API_URL=https://your-api-url

## Deployment
1. Push to GitHub
2. Create Vercel project
3. Add GitHub Secrets:
   - VERCEL_TOKEN
   - VERCEL_ORG_ID
   - VERCEL_PROJECT_ID
4. Push to main branch
