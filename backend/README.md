# 3D Dashboard Project

This project consists of a **Vue/React Frontend** (Visualization) and a **FastAPI Backend** (Analytics & Simulation).

## 🚀 Quick Start

### 1. Backend Setup (Python)

1.  **Navigate to backend:**
    ```bash
    cd backend
    ```

2.  **Install Dependencies:**
    ```bash
    pip install -r requirements.txt
    ```

3.  **Configure Environment:**
    - Open `backend/.env`.
    - Add your Supabase connection string:
      ```env
      DATABASE_URL=postgresql://postgres:PASSWORD@db.PROJECT.supabase.co:5432/postgres
      ```
4.  **Run Server:**
    ```bash
    python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
    ```
    - API Docs: [http://localhost:8000/docs](http://localhost:8000/docs)
    - WebSocket: `ws://localhost:8000/ws/live-feed`

### 2. Frontend Setup (Node.js)

1.  **Navigate to frontend:**
    ```bash
    cd frontend
    ```

2.  **Install & Run:**
    ```bash
    npm install
    npm run dev
    ```
    - Dashboard: [http://localhost:3000](http://localhost:3000)

---

## 🧠 Analytics Engines

The backend includes two custom engines running in real-time:

1.  **Predictive Risk Engine**:
    - Analyzes crowd counts over a sliding window (30 seconds).
    - Uses Linear Regression (NumPy) to forecast risk levels 10 seconds into the future.
    - Statuses: `Low`, `Medium`, `High`, `Critical`.

2.  **Heatmap Engine**:
    - Generates a 2D density grid (20x20 resolution) of the 100x100m floor plan.
    - Used for overlaying hot/cold zones on the 3D floor.

## 📡 API Endpoints

- **GET /**: Health check.
- **WS /ws/live-feed**: Main data stream. Sends a JSON payload every 0.1s containing:
    - `scene`: Object coordinates (x, y, z) for 3D rendering.
    - `analytics.prediction`: Risk analysis data.
    - `analytics.heatmap`: 2D grid data.
