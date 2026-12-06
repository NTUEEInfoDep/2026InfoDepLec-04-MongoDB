# Expense tracker

## Setup

Install backend dependencies:

```sh
cd backend
npm install
cp .env.default .env
```

Fill in the environement variables:
``` sh
PORT=8000
MONGO_URL=mongodb://127.0.0.1:27017
MONGO_DATABASE=expense_tracker
```

Start the MongoDB server from the project root:

```sh
cd ..
docker compose up -d
```

Run the backend:

```sh
cd backend
npm run dev
```

The backend reads `PORT`, `MONGO_URL`, and `MONGO_DATABASE` from `backend/.env`.
The tracked `backend/.env.default` provides local defaults; keep any real
credentials in `.env`, which is ignored by Git. MongoDB data persists in the
`mongodb_data` Docker volume across container restarts.

To shutdown database:
```sh
docker compose down
```
Remove stored data (volumes) also:
```sh
docker compose down -v
```

## View webpage
Open ```index.html```
