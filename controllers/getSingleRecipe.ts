import { Request, Response } from "express";
import mongoose from "mongoose";
import receipeModel from "../models/receipe.model";

const getSingleRecipe = async (req: Request, res: Response) => {
  const id = req.params.id;

  const db: any = mongoose.connection.db;

  const data = await receipeModel.findOne({
    _id:id,
  })

  res.status(200).json({
    status: "success",
    data: data,
  });
};

export default getSingleRecipe;
