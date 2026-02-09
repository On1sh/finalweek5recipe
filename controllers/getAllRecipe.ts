import { Request, Response } from "express";
import mongoose from "mongoose";
import receipeModel from "../models/receipe.model";

const getAllReceipe = async (req: Request, res: Response) => {
  //get data from model
 const data = await receipeModel.find({});

  res.status(200).json({
    status: "success",
    total_receipe: data?.length,
    data: data,
  });
};

export default getAllReceipe;
