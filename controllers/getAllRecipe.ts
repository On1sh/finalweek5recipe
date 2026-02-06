import { Request, Response } from "express";
import mongoose from "mongoose";

const getAllReceipe = async (req: Request, res: Response) => {
  const db = mongoose.connection.db;

  const data = await db?.collection("receipe").find({}).toArray();

  res.status(200).json({
    status: "success",
    total_receipe: data?.length,
    data: data,
  });
};

export default getAllReceipe;
