import { Router } from "express";
import { autoInjectable } from "tsyringe";
import { SensorController } from "./sensor.controller";
import { validateBody } from "../../middleware/validation.middleware";
import { CreateSensorDataDTO } from "./dto/updateSensor.dto";

@autoInjectable()
export class SensorRouter {
  private readonly router: Router = Router();

  constructor(private readonly unitController: SensorController) {
    this.initializeRoutes();
  }

  private initializeRoutes = (): void => {
    this.router.get("/:unitId/pump", this.unitController.GetPumpStatus);
    this.router.post(
      "/:unitId",
      validateBody(CreateSensorDataDTO),
      this.unitController.CreateSensorData,
    );
  };

  getRouter(): Router {
    return this.router;
  }
}
