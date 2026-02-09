import express from "express";
import mongoose from "mongoose";
import getAllReceipe from "./controllers/getAllRecipe";
import createRecipe from "./controllers/createRecipe";
import getSingleRecipe from "./controllers/getSingleRecipe";
import updateRecipe from "./controllers/updateRecipe";
import deleteRecipe from "./controllers/deleteRecipe";

import dns from "node:dns/promises";


dns.setServers(["1.1.1.1"]);

require("dotenv").config();

const server = express();

server.use(express.json());

server.listen(8000, async () => {
  console.log("Server started successfully!");

  await mongoose.connect(String(
    process.env.mongo_url)
  );

  console.log("Database connected successfully!");
});

server.get("/", getAllReceipe);
server.get("/single/:id", getSingleRecipe);
server.post("/", createRecipe);
server.patch("/:id", updateRecipe);
server.delete("/:id", deleteRecipe);
