# Server — Manual Assignment Version

This `server/` folder contains a simplified, manual implementation intended for a student assignment. Notes:

- Persistence: `lowdb` (file-based JSON) is used. Data is stored in `server/data/db.json`.
- Security: Passwords are stored as plain text on purpose for the manual submission. Do NOT use this in production.
- Purpose: Keep the implementation simple and easy to explain in the assignment writeup.

How to run:

```powershell
cd server
npm install
npm start
```

If you later want a production-ready version, we can:
- Add bcrypt password hashing and JWTs.
- Replace lowdb with MongoDB (mongoose) or another RDBMS.

