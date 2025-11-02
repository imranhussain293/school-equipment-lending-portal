// Simple lowdb helper for the assignment
// Written in a straightforward way to be easy to understand by reviewers
const fs = require('fs');
const path = require('path');
const { LowSync, JSONFileSync } = require('lowdb');

const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const file = path.join(dataDir, 'db.json');
const adapter = new JSONFileSync(file);
const db = new LowSync(adapter);

// initialize
db.read();
if (!db.data) db.data = { users: [] };

function findUser(username) {
  db.read();
  if (!db.data) db.data = { users: [] };
  return db.data.users.find(u => u.username === username);
}

function addUser(user) {
  db.read();
  if (!db.data) db.data = { users: [] };
  db.data.users.push(user);
  db.write();
}

module.exports = { findUser, addUser };

