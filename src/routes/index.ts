import express from "express";
import {authRouter}from "@/routes/auth.route"

const rootRouter = express.Router();


// auth route
rootRouter.use("/users",authRouter);

export {rootRouter};
