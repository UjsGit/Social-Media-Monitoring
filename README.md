# OSINT Monitoring Dashboard

Welcome to the frontend repository for the OSINT Monitoring Dashboard. This application is built with Next.js, Tailwind CSS, and Shadcn UI.

## 🚀 Current Status: Frontend Mock Phase

**ATTENTION TEAM:** 
The UI components and layouts are fully built, but **the data currently displayed in the application is MOCK DATA generated locally.** 

Real backend API integration is **pending**.

We have implemented a robust service layer that mimics real network requests (including loading states and simulated network delays). This allows the frontend to behave exactly like a production application while we wait for the backend APIs to be completed.

## 🔗 Backend Team Instructions

If you are on the backend team, please review the **`API_CONTRACT.md`** file located in the root of this repository.

The `API_CONTRACT.md` details:
- All required endpoints
- The exact JSON response schemas the frontend expects
- Query parameters and HTTP status codes

Once the backend endpoints are ready and deployed, integrating them into the frontend will only require flipping a single configuration toggle (changing `NEXT_PUBLIC_USE_MOCK_DATA=false`) and updating the base URL in our service layer (`src/services/api.ts`).

## 💻 How to Run Locally

First, make sure you have Node.js installed. Then, clone the repository and navigate into the `dashboard` folder:

```bash
cd dashboard
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Environment Variables

If you need to test the UI without mock data (expecting API failures), you can change the mock data flag in `.env.local`:

```
NEXT_PUBLIC_USE_MOCK_DATA=true # Set to false to test real API fetches
```
