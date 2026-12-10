# MongoDB setup

1. Install MongoDB Community Server and ensure the MongoDB service is running.
2. The default `.env` uses `mongodb://127.0.0.1:27017/collaborative_todo`.
3. MongoDB creates the database/collection when the first task document is inserted.
4. For Atlas, use the connection URI in `.env`; keep credentials private.
5. Start the API with `npm run dev` and check `http://localhost:5001/health`.
