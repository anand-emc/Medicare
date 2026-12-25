import express from "express";
import cors from "cors";
import "dotenv/config";

import { clerkMiddleware } from "@clerk/express";
import { connectDB } from "./config/db.js";
import dns from "dns";
import doctorRouter from "./routes/doctorRouter.js";
import serviceRouter from "./routes/serviceRouter.js";
import appointmentRouter from "./routes/appointmentRouter.js";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = express();
const port = 4000;

//Middleware
app.use(cors());
app.use(clerkMiddleware());
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ limit: "20mb", extended: true }));

//DB
connectDB();

//ROUTES
app.use("/api/doctors",doctorRouter);
app.use("/api/service",serviceRouter);
app.use("/api/appointments",appointmentRouter);

app.get('/',(req,res) =>{
    res.send("API working");
})

app.listen(port,() => { 
    console.log(`Server Started on http://localhost:${port}`);
    
})