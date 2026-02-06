import express from "express";
import mongoose from "mongoose";
import getAllReceipe from "./controllers/getAllRecipe";
import createRecipe from "./controllers/createRecipe";
import getSingleRecipe from "./controllers/getSingleRecipe";
import updateRecipe from "./controllers/updateRecipe";
import deleteRecipe from "./controllers/deleteRecipe";

const server = express();

server.use(express.json());

server.listen(8000, async () => {
  console.log("Server started successfully!");

  await mongoose.connect(
    "mongodb+srv://admin:admin123@cluster0.0ohi3kp.mongodb.net/receipe",
  );

  console.log("Database connected successfully!");
});

server.get("/", getAllReceipe);
server.get("/single/:id", getSingleRecipe);
server.post("/", createRecipe);
server.patch("/:id", updateRecipe);
server.delete("/:id", deleteRecipe);
