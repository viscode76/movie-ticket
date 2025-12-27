import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { clerkMiddleware } from "@clerk/express";
import { serve } from "inngest/express";

import { inngest, functions } from "./inngest/index.js";
import router from "./routes/router.js";
import dbConnect from "./config/dbConnect.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// middleware
app.use(express.json());
app.use(cors());
app.use(clerkMiddleware());

// mount router (optional API routes)
// app.use("/api/v1", router);

// Inngest route
app.use("/api/inngest", serve({ client: inngest, functions }));

// home route
app.get("/", (req, res) => {
    res.send("Welcome to the home page");
});

// connect to database
await dbConnect();

// start server
app.listen(PORT, () => {
    console.log(`Server is listening at port ${PORT}`);
});
