import express from "express";
import Task from "../models/Task.js";

const router = express.Router();

router.post("/", async (req, res) => {

    const { name, description, status } = req.body;

    const task = new Task({
        name,
        description,
        status
    });

    await task.save();
    res.json(task);
});

router.get("/", async (req, res) => {

    const tasks = await Task.find();
    res.json(tasks);
});

router.delete("/:id", async (req, res) => {

    await Task.findByIdAndDelete(req.params.id);
    res.json({message:"Task deleted"});
});

router.put("/:id", async (req,res)=>{

const {status} = req.body;

await Task.findByIdAndUpdate(req.params.id,{status});

res.json({message:"Status updated"});

});

export default router;