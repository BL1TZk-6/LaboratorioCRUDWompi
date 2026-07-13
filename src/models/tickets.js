import mongoose, { Schema, model } from "mongoose";

const ticketSchema = new Schema( 
    {
        customerId:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "client"
        },
        quantity: {
            type: Number
        },
        total: {
            type: Number
        },
        paymentStatus: {
            type: String
        },
        transactionId: {
            type: String
        },
    }, {
        timestamps: true,
        strict: false
    }
)

export default model ("ticket", ticketSchema);