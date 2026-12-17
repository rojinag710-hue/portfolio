# Full stack example (optional extension)

A small real full stack app: HTML/JS front end, an Express API and a JSON file as the database.

1. Install Node.js 18 or newer.
2. In this folder run `npm install`, then `npm start`.
3. Open http://localhost:3000, add some names and reload. They are saved in `db.json`.

Endpoints: `GET /api/users` returns all users. `POST /api/users` with `{"name":"Rojina"}` returns 201 and the new user, or 400 if the name is empty.
