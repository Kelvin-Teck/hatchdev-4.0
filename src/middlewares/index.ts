import { NextFunction, Request, Response } from "express";

export const logger = (req: Request, res: Response, next: NextFunction) => {
  console.log(`${req.url} -------- ${req.method} ------- ${new Date()}`);
  next();
};


export const firstMiddleware = (req: Request, res:Response, next:NextFunction) => {
  console.log("First middleware executed");

  next()
};

export const secondMiddleware = (req:Request, res:Response, next:NextFunction) => {
  console.log("Second middleware executed");

  next();
};