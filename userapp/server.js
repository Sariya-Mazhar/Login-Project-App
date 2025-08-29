const express = require("express");
const mongoose = require("mongoose");
const cors = require ("cors")
require("dotenv").config();

const authRoutes = require("./routes/autherization");
const dashboardRoutes = require("./routes/dashboard");

const app= express();
app.use(express.json());
app.use(cors())

app.use("/auth",authRoutes);
app.use("/dashboard",dashboardRoutes)

mongoose.connect("mongodb://127.0.0.1:27017/jwtdemo")
.then(()=>{
    console.log("DB Connected")
});


app.listen(3056,()=> console.log("server running successfully"))