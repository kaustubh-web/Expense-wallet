import express from "express";
import dotenv from "dotenv";
import { sql, initDB } from "./config/db.js";
import ratelimiter from "./middleware/rateLimiter.js";
import transactionsRoute from "./routes/transactionsRoute.js";

dotenv.config();

const app=express();


app.use(ratelimiter);
app.use(express.json());

const PORT= process.env.PORT || 5001;




app.get("/", (req,res)=>{
 res.send("it's working");
});

app.use("/api/transactions",transactionsRoute);


console.log("my port :", process.env.PORT);

initDB().then(()=>{
    app.listen(PORT,()=>{
        console.log("Server is up and running on port:", PORT);
    });
});