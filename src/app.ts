//This file creates the Express app, sets up middleware, and mounts routes.

import express, { Application } from "express";
import cors from "cors";

const app: Application = express();

// Middlewares
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
   res.json({ message: "Hello from server! User Manager API is running 🚀" }); 
});

export default app;

