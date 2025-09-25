import mongoose from "mongoose";
const { Schema } = mongoose;
const courseSchema = new Schema({
  title: { type: String, required: true },
  description: String,
    price: { type: Number, required: true },
});

export const Course = mongoose.model("Course", courseSchema);
