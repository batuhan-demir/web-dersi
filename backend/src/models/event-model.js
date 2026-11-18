import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 100,
    },
    category: {
        type: String,
        required: true,
        trim: true,
        enum: ["Atölye", "Söyleşi", "Seminer", "Yarışma"],
    },
    capacity: {
        type: Number,
        required: true,
        min: 0,
        default: 0,
    },
    date: {
        type: String,
        required: true,
    },
    time: {
        type: String,
        default: "",
    },
    location: {
        type: String,
        trim: true,
        default: "",
    },
    description: {
        type: String,
        trim: true,
        default: "",
        maxlength: 500,
    },
}, {
    timestamps: true,
});

export const Event = mongoose.model("Event", eventSchema);