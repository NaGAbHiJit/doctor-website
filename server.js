const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/doctorDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

const Appointment = mongoose.model("Appointment", {
    name: String,
    email: String,
    date: String,
    problem: String
});

app.post("/book", async (req,res)=>{
    const newAppointment = new Appointment(req.body);
    await newAppointment.save();
    res.json({message:"Appointment Booked"});
});

app.get("/appointments", async (req,res)=>{
    const data = await Appointment.find();
    res.json(data);
});

app.listen(3000, ()=>{
    console.log("Server running on http://localhost:3000");
});