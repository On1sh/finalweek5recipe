import { Request, Response } from "express";
import mongoose from "mongoose";

const updateRecipe = async (req: Request, res: Response) => {
  const id = req.params.id;
  const { item, ingredients } = req.body;

  const db = mongoose.connection.db;

  const data = await db?.collection("receipe").updateOne(
    {
      _id: new mongoose.Types.ObjectId(id.toString()),
    },
    {
      $set: {
        item,
        ingredients,
      },
    },
  );

  res.status(200).json({
    status: "Updated",
    data: data,
  });
};

export default updateRecipe;
