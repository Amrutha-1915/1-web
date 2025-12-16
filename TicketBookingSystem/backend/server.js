const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const DB_FILE = "db.json";

function readDB() {
  return JSON.parse(fs.readFileSync(DB_FILE));
}

function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}                                                                                                      

// REGISTER
app.post("/register", (req, res) => {
  const db = readDB();
  db.users.push({ ...req.body, tickets: [] });
  writeDB(db);
  res.json({ message: "User registered" });
});

// LOGIN
app.post("/login", (req, res) => {
  const db = readDB();
  const user = db.users.find(
    u => u.email === req.body.email && u.password === req.body.password
  );
  if (!user) return res.status(401).json({ message: "Invalid login" });
  res.json(user);
});

// BOOK TICKET
app.post("/book", (req, res) => {
  const db = readDB();

  console.log("BOOK API CALLED");
  console.log(req.body);

  const user = db.users.find(u => u.email === req.body.email);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.tickets.push(req.body.ticket);
  writeDB(db);

  console.log("DB UPDATED SUCCESSFULLY");

  res.json({ message: "Ticket booked" });
});


// VIEW TICKETS
app.get("/tickets/:email", (req, res) => {
  const db = readDB();
  const user = db.users.find(u => u.email === req.params.email);
  res.json(user.tickets);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
