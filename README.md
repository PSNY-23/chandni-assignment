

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

---


to search filgiht add this field only

const [form, setForm] = useState({
    type: (searchParams.get("type") as "O" | "R") || "R",
    className: (searchParams.get("className") as "ECONOMY" | "BUSINESS" | "PREMIUM_ECONOMY" | "FIRST") || "ECONOMY",
    ADT: searchParams.get("ADT") || "1",
    CHD: searchParams.get("CHD") || "0",
    INF: searchParams.get("INF") || "0",
    noOfSegments: searchParams.get("noOfSegments") || "0",
    origin: searchParams.get("origin") || "DEL",
    originCountry: searchParams.get("originCountry") || "IN",
    destination: searchParams.get("destination") || "BLR",
    destinationCountry: searchParams.get("destinationCountry") || "IN",
    departureDate: searchParams.get("departureDate") || "2026-04-11",
    returnDate: searchParams.get("returnDate") || "2026-04-12",
  });


  //if you are not putting the aggregator url the backend is designed to return the isngle available data, but if you put hte aggregator url the things will 
  work for all query.

  other wise whateever sfield you choose in form it willl return the same flight
  data we availabe 