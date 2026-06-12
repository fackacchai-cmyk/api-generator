# API Generator 🚀

Apna koi bhi data (JSON/CSV) upload karo aur instant API key pao!

## Project Structure

```
api-generator/
├── backend/       ← Node.js + Express server
└── frontend/      ← React UI
```

## Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# .env mein apna MongoDB URI daalo
npm start
```

## Frontend Setup

```bash
cd frontend
npm install
npm start
```

## API Endpoints

| Method | Route        | Kaam                        |
|--------|--------------|-----------------------------|
| POST   | /api/upload  | File upload → API key lo    |
| GET    | /api/query   | API key se data fetch karo  |

## Usage Example

### Upload
```bash
curl -X POST http://localhost:3000/api/upload \
  -F "file=@contacts.json" \
  -F "label=Family Contacts"
```

### Query
```bash
curl http://localhost:3000/api/query \
  -H "x-api-key: ak_your_key_here"

# Search karo
curl "http://localhost:3000/api/query?search=Ram&field=name" \
  -H "x-api-key: ak_your_key_here"
```
