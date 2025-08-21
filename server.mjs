import "dotenv/config";
import express from "express";
import { MongoClient } from "mongodb";

const app = express();
const port = 8080;

const uri = process.env.MONGO_URI;

const client = new MongoClient(uri);

async function run(req, res) {
  try {
    await client.connect();

    await client.db("admin").command({ ping: 1 });
    res.json({ message: "Successfully connected to the database!" });
  } catch (error) {
    res.status(500).json({ message: "failed to connect to the database" });
  } finally {
    await client.close();
  }
}

app.get("/", async (req, res) => {
  run(req, res).catch(console.dir);
});

app.listen(port, () => {
  console.log(`Server open at http:localhost:${port}`);
});
