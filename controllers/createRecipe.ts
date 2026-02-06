import { Request, Response } from "express";
import mongoose from "mongoose";

const createRecipe = (req: Request, res: Response) => {
  console.log(req.body);

  const item = req.body.item;
  const ingredients = req.body.ingredients;

  if (!item) {
    return res.status(400).json({
      message: "Please provide item",
    });
  }

  if (!ingredients) {
    return res.status(400).json({
      message: "Please provide ingredients",
    });
  }

  const db = mongoose.connection.db;

  db?.collection("receipe").insertOne({
    item: item,
    ingredients: ingredients,
  });

  res.status(200).json({
    status: "recipe created",
  });
};

export default createRecipe;
