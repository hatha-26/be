import { NextFunction, Request, Response } from "express";
import { injectable } from "tsyringe";
import { ApiError } from "../../utils/api-error";
import { SensorService } from "./sensor.service";

@injectable()
export class SensorController {
  constructor(private readonly unitService: SensorService) {}

  CreateSensorData = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const body = req.body as any;
      const unitId = req.params.unitId;
      const result = await this.unitService.CreateSensorData(body, unitId);
      res.status(201).send(result);
    } catch (error) {
      next(error);
    }
  };

  GetPumpStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const unitId = req.params.unitId;
      const result = await this.unitService.GetPumpStatus(unitId);
      res.status(200).send({ pumpStatus: result });
    } catch (error) {
      next(error);
    }
  };
}
