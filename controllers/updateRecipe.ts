import { Request, Response } from "express";
import mongoose from "mongoose";
import receipeModel from "../models/receipe.model";

const updateRecipe = async (req: Request, res: Response) => {
  const id = req.params.id;
  const { item, ingredients } = req.body;
await receipeModel.updateOne({
  _id:id
},{
  item:item,
  ingredients:ingredients,
},);

  res.status(200).json({
    status: "Updated",
    
  });
};

export default updateRecipe;
