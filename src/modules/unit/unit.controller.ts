import { NextFunction, Request, Response } from "express";
import { injectable } from "tsyringe";
import { CreateUnitDTO } from "./dto/createUnit.dto";
import { GetUnitsDataDto } from "./dto/getUnitsData.dto";
import { UnitService } from "./unit.service";
import { ApiError } from "../../utils/api-error";
import { plainToInstance } from "class-transformer";
import { UpdateUnitDTO } from "./dto/updateUnit.dto";

@injectable()
export class UnitController {
  constructor(private readonly unitService: UnitService) {}

  createUnit = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const body = req.body as CreateUnitDTO;
      const result = await this.unitService.createUnit(body);
      res.status(201).send(result);
    } catch (error) {
      next(error);
    }
  };
  getUnitById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const unitId = req.params.unitId;
      const result = await this.unitService.getUnitById({ unitId });
      res.status(200).send(result);
    } catch (error) {
      next(error);
    }
  };
  getUnits = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const query = plainToInstance(GetUnitsDataDto, req.query);
      console.log(query);
      const result = await this.unitService.getUnits(query);
      res.status(200).send(result);
    } catch (error) {
      next(error);
    }
  };
  updateUnit = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const unitId = req.params.unitId;
      const body = req.body as UpdateUnitDTO;
      const result = await this.unitService.updateUnit(unitId, body);
      res.status(200).send(result);
    } catch (error) {
      next(error);
    }
  };

  deleteUnit = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const unitId = req.params.unitId;
      await this.unitService.deleteUnit(unitId);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}
