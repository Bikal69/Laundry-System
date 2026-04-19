import { NextFunction, Request, Response } from "express";

export class OrderController {
  constructor(
    private createOrder: any,
    private updateStatus: any,
    private getOrders: any,
    private dashboard: any
  ) {}

  create = async (req: Request, res: Response,next:any) => {
    try{
        const result = await this.createOrder.execute(req.body);
        res.json(result);
    }catch(err){
        next(err);
    }
  };

  updateStatusHandler = async (req: Request, res: Response,next:any) => {
    try{
        const result = await this.updateStatus.execute(
        req.params.id,
        req.body.status
        );
        res.json(result);
}catch(err){
    next(err);
}
  };

  getAll = async (req: Request, res: Response,next:any) => {
    try{
        const result = await this.getOrders.execute(req.query);
        res.json(result);
    }catch(err){
        next(err);
    }
  };

  dashboardHandler = async (req: Request, res: Response,next:any) => {
    try{
        const result = await this.dashboard.execute();
        res.json(result);
    }catch(err){
        next(err);
    }
  };
}