# Startup Guide for Zynocs Future Tech Solutions

This project consists of a React Frontend and an Express Backend.

## Prerequisites
- Node.js (v18 or higher)
- npm or yarn

## 1. Backend Setup (API Server)
The backend handles AI integration, contact forms, and authentication simulations.

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Configure Environment Variables:
    - Create a `.env` file in the `backend` directory.
    - Setup your Gemini API Key:
      ```env
      GEMINI_API_KEY=your_actual_api_key_here
      PORT=5000
      ```

4.  Start the Backend Server:
    ```bash
    npm run dev
    ```
    The server will start on `http://localhost:5000`.

## 2. Frontend Setup (React App)
The frontend is built with Vite and React.

1.  Navigate to the project root (if you are in `backend`, go back up):
    ```bash
    cd ..
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Start the Development Server:
    ```bash
    npm run dev
    ```
    The app will act as a proxy for `/api` requests to the backend.
    Open `http://localhost:3000` (or the port shown in terminal) to view the app.

## Notes
- **AI Chat**: Requires a valid Google Gemini API Key in the backend `.env`.
- **Contact Form**: Submits to the backend, which currently logs to console (simulate email).
- **Login**:
    - Client Demo: `admin@zynocs.com` / `admin123`
    - Admin Demo: `owner@zynocs.com` / `admin123`
