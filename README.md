# mern-stack

![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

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