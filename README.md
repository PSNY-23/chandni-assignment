## 🛠️ Getting Started: Docker (Recommended)

The fastest way to run the entire stack (Frontend, Backend, and Database) is using Docker Compose.

### 1. Start the containers

```bash
docker-compose up --build
docker-compose up -d --build
```

### 2. Seed the Database

Once the containers are running, you need to populate the airport data (only needed once):

```bash
docker exec -it aeroedit-server bun run seed
```

### 3. Access the application

- **Frontend**: [http://localhost:3000](http://localhost:3000)
- **Backend API**: [http://localhost:5000](http://localhost:5000)
- **Health Check**: [http://localhost:5000/health](http://localhost:5000/health)

---

## 💻 Local Setup (Without Docker)

If you prefer to run the application manually on your machine, follow these steps.

### Prerequisites

- Node.js 20+
- Bun (for the backend)
- A running MongoDB instance (Local or Atlas)

### 1. Configure Environment Variables

Create `.env` files in both the `client` and `server` folders based on the existing `.env.example` files.

**Server (`server/.env`):**

```env
PORT=5000
MONGODB_URL=your_mongodb_connection_string
FLIGHT_AGGREGATOR_URL=http://localhost:5000/api/flight-data
```

### 2. Setup the Backend

```bash
cd server
bun install
bun run seed  # Populates airport data
bun run dev   # Starts server at http://localhost:5000
```

### 3. Setup the Frontend

```bash
cd client
npm install
npm run dev   # Starts frontend at http://localhost:3000
```

### 4. Important

To search flight you must enter this field only for now;
- **Flight Type**: Round Trip
- **Origin**: DEL
- **Destination**: DXB
- **Departure Date**: 2026-03-02
- **Return Date**: 2026-03-05
- **Adults**: 2
- **Children**: 2
- **Infants**: 1
- **Class**: Economy


Without the aggregator URL: If the aggregator URL is not provided, the backend will return a single available flight based on the selected form parameters. This means that regardless of the values you set in the form (such as flight type, class, or dates), you'll get the same flight data that is currently available.

With the aggregator URL: If the aggregator URL is provided, the backend will use it to query the aggregator for a broader set of flight data, returning results for all flights that match the search criteria. This ensures more comprehensive search results across all available options.
