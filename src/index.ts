// Libraries
import cors    from "cors";
import dotenv  from "dotenv";
import express from 'express';

// Configurations
dotenv.config();

// Routes
import v1UserRouter from "./v1/routes/UserRoutes.ts";

// Constants
const app  = express();
const PORT = process.env.PORT || 8000;

// MiddleWare
app.use(cors);
app.use("/api/v1/users", v1UserRouter);

// Server Initialization
app.listen(PORT, () => {
    console.log("Server is listening on port " + PORT);
});