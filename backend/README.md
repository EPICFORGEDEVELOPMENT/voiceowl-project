### VoiceOwl Backend (Node.js + TypeScript)

A minimal, production-leaning API that accepts an audio URL, "downloads" it (mocked), returns a dummy transcription, and stores the result in MongoDB.

I kept the code small but structured like a real service so it’s easy to extend.

### How it’s structured

- `src/app.ts`: Express app (middleware, routes, error handler). No side-effects. Easy to test.
- `src/server.ts`: Loads env, connects to Mongo, and starts the server.
- `src/config/db.ts`: Mongoose connection with clear errors.
- `src/constants/messages.ts`: All user-facing/static strings live here.
- `src/controllers/`: Thin HTTP layer.
- `src/services/`: Business logic (download mock, retry, database write, listing).
- `src/models/Transcription.ts`: Mongoose schema.
- `src/utils/retry.ts`: Simple exponential backoff helper.
- `tests/`: Jest + Supertest; uses `MongoMemoryServer` with a fallback to real Mongo.

### What the API does

- **POST `/transcription`**
  - Body: `{ "audioUrl": "https://..." }`
  - Simulates a download with retry (random failures outside tests)
  - Saves `{ audioUrl, transcription: "transcribed text", createdAt }` in MongoDB
  - Returns `{ id: "<mongodb id>" }`

- **GET `/transcriptions`**
  - Returns an array of all stored transcriptions

### Getting started

1) Install deps
```
cd backend
npm install
```

2) Configure env
- Copy `.env.example` to `.env` and set your MongoDB connection string.
- Example (local):
```
MONGO_URI=mongodb://localhost:27017/voiceowl
PORT=5000
```
- Example (Atlas): put your `mongodb+srv://...` string.

3) Run
```
npm run dev
```
Server logs: "MongoDB connected" and "Server running on port 5000".

### Scripts you’ll use
- `npm run dev`: Start dev server (`ts-node-dev`)
- `npm run build`: Type-check and emit JS to `dist/`
- `npm start`: Run compiled server
- `npm test`: Jest + Supertest tests
- `npm run lint`: ESLint over `src/**/*.ts`

### Quick API check (curl)

- Create a transcription
```
curl -X POST http://localhost:5000/transcription \
  -H "Content-Type: application/json" \
  -d '{"audioUrl":"https://example.com/sample.mp3"}'
```
Response:
```
{"id":"<mongodb-id>"}
```

- List transcriptions
```
curl http://localhost:5000/transcriptions
```

### Testing notes
- Tests prefer `MongoMemoryServer` for isolation.
- On some Windows setups, `mongodb-memory-server` can fail due to AV or permissions. The tests will then fall back to a real Mongo instance if `MONGO_URI` is present.
- If you see startup timeouts, set `MONGO_URI` in your shell and re-run:
```
$env:MONGO_URI="mongodb://localhost:27017/voiceowl_test"; npm test
```

### Troubleshooting
- "MONGO_URI not set": add it to `.env` or export it in your shell before starting.
- Tests hang on Windows: try the fallback by setting `MONGO_URI` and re-running tests.

### Why these choices
- Split `app` and `server` for clean tests (no listening/DB side effects during import).
- Central `messages` constants to avoid magic strings and keep errors consistent.
- Simple retry with exponential backoff for the mock download.
- Strict TypeScript, ESLint, Prettier for healthy defaults.

### What I’d do next for production
- Input validation (e.g., Zod/Joi) and better error classification
- Pagination on `GET /transcriptions`
- Observability (structured logs, request IDs, metrics)
- Auth/rate limiting as needed
- CI/CD and Docker
- Real download/transcription integration

— Adityavardhan Nagamalli