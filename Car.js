import mongoose from "mongoose";

const CarSchema = new mongoose.Schema(
    {
        id: String,
        model: String,
        brand: String,
        year: Number,
        color : String,
        price : Number,
        available :Boolean,
        plate : String,
    },
    { collection: "cars" }
);

export default mongoose.model("Car", CarSchema);