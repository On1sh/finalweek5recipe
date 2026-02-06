import { Request, Response } from "express";
import mongoose from "mongoose";

const deleteRecipe = async (req: Request, res: Response) => {
  const id = req.params.id;

  const db = mongoose.connection.db;

  await db?.collection("receipe").deleteOne({
    _id: new mongoose.Types.ObjectId(id.toString()),
  });

  res.status(200).json({
    status: "Deleted",
  });
};

export default deleteRecipe;
