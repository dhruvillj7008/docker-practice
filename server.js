const express = require('express');
const bodyParser = require('body-parser');
const { MongoClient } = require('mongodb');
const path = require('path');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const mongoUrl = process.env.MONGO_URL || "mongodb://root:example@localhost:27017/?authSource=admin";

const dbName = "registration_demo";

let db;
let usersCollection;

// Function to connect to MongoDB
async function connectDB() {
  const client = new MongoClient(mongoUrl);
  await client.connect();
  console.log("✅ Connected to MongoDB");

  db = client.db(dbName);
  usersCollection = db.collection("users");
}

// Routes
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/index.html"));
});

app.post("/register", async (req, res) => {
  try {
    if (!usersCollection) {
      return res.status(500).send("Database not initialized yet. Try again.");
    }

    const { name, email, password } = req.body;
    await usersCollection.insertOne({ name, email, password });

    res.send(`<h2>🎉 User Registered Successfully!</h2>
              <p><a href="/">Go back</a></p>`);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error: " + err.message);
  }
});

// Start server only after DB connection
connectDB()
  .then(() => {
    app.listen(3001, () => {
      console.log("🚀 Server running at http://localhost:3001");
    });
  })
  .catch(err => {
    console.error("❌ MongoDB connection failed:", err);
    process.exit(1); // exit if DB connection fails
  });
