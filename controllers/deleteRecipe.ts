import { Request, Response } from "express";
import mongoose from "mongoose";
import receipeModel from "../models/receipe.model";

const deleteRecipe = async (req: Request, res: Response) => {
  const id = req.params.id;

 await receipeModel.deleteOne({
  _id:id,
 });

  res.status(200).json({
    status: "Deleted",
  });
};

export default deleteRecipe;
