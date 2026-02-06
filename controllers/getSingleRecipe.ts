import { Request, Response } from "express";
import mongoose from "mongoose";

const getSingleRecipe = async (req: Request, res: Response) => {
  const id = req.params.id;

  const db: any = mongoose.connection.db;

  const data = await db
    ?.collection("receipe")
    .find({
      _id: new mongoose.Types.ObjectId(id.toString()),
    })
    .toArray();

  res.status(200).json({
    status: "success",
    data: data,
  });
};

export default getSingleRecipe;
