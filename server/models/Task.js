import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    name: String,
    description: String,
    status: {
        type: String,
        default: "Pending"
    }
});

export default mongoose.model("Task", taskSchema);