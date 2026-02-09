import mongoose from "mongoose";

const recepieSchema = new mongoose.Schema({

   name: {
    type: String,
    required: true
  },
  ingredients: {
    type: [String],
    required: true
  }


});

const receipeModel = mongoose.model("allreceipe",recepieSchema);

export default receipeModel;