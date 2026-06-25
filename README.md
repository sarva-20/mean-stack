# mern-stack

![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)

A full-stack web app built while learning the MERN stack. This repo covers the fundamentals — connecting a React frontend to a Node/Express backend with MongoDB as the database.

---

## Tech stack

- **MongoDB** — database
- **Express.js** — REST API / backend framework
- **React** — frontend UI (Vite + JavaScript)
- **Node.js** — runtime

---

## Project structure

```
mern-stack/
├── backend/
│   ├── config/         # DB connection
│   ├── controller/     # Route handlers
│   ├── models/         # Mongoose schemas
│   ├── routes/         # API routes
│   └── server.js       # Entry point
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── store/
│   ├── index.html
│   └── vite.config.js
├── .env                # Not committed — see .env.example
└── package.json
```

---

## Notes

This was a learning project — the goal was to get comfortable with how the pieces of the MERN stack fit together, not to ship production-ready code. Expect rough edges.

---

## License

MIT