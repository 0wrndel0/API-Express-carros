import mongoose from "mongoose";

const SaleSchema = new mongoose.Schema(
    {
        UserID :String,
        carId : String,
        saleValue : Number,
        paymentMethod : String,
        dateofSale : String,
         status : String,
 
    },
    { collection: "Sales" }
);
export default mongoose.model("Sale", SaleSchema);