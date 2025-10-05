import { Router } from "express";
import { autoInjectable } from "tsyringe";
import { validateBody } from "../../middleware/validation.middleware";
import { CreateUnitDTO } from "./dto/createUnit.dto";
import { UnitController } from "./unit.controller";
import { UpdateUnitDTO } from "./dto/updateUnit.dto";

@autoInjectable()
export class UnitRouter {
  private readonly router: Router = Router();

  constructor(private readonly unitController: UnitController) {
    this.initializeRoutes();
  }

  private initializeRoutes = (): void => {
    this.router.post(
      "/",
      validateBody(CreateUnitDTO),
      this.unitController.createUnit,
    );
    this.router.get("/", this.unitController.getUnits);
    this.router.get("/:unitId", this.unitController.getUnitById);
    this.router.delete("/:unitId", this.unitController.deleteUnit);
    this.router.patch(
      "/:unitId",
      validateBody(UpdateUnitDTO),
      this.unitController.updateUnit,
    );
    this.router.delete("/:unitId", this.unitController.deleteUnit);
  };

  getRouter(): Router {
    return this.router;
  }
}
