import { NextFunction,Request,Response } from "express";
import { HttpException } from "@/lib/exception";

export const errorMiddleware = async(error:HttpException,req:Request,res:Response,next:NextFunction)=>{
    res.status(409).json({
        message:error.message,
        errorCode:error.errorCode,
        errors:error.errors
    })
}