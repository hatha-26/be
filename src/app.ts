import cors from "cors";
import express, { json } from "express";
import helmet from "helmet";
import "reflect-metadata";
import { container } from "tsyringe";
import { env } from "./config";
import { errorMiddleware } from "./middleware/error.middleware";
import { AuthRouter } from "./modules/auth/auth.router";
import { UnitRouter } from "./modules/unit/unit.router";
import { SensorRouter } from "./modules/sensor/sensor.router";

export default class App {
  public app;

  constructor() {
    this.app = express();
    this.configure();
    this.routes();
    this.handleError();
  }

  private configure(): void {
    this.app.use(helmet());
    this.app.use(cors());
    this.app.use(json());
  }

  private routes(): void {
    const authRouter = container.resolve(AuthRouter);
    const unitsRouter = container.resolve(UnitRouter);
    const sensorRouter = container.resolve(SensorRouter);
    this.app.get("/", (_, res) => {
      res.send("Welcome");
    });
    // this.app.use("/auth", authRouter.getRouter());
    this.app.use("/units", unitsRouter.getRouter());
    this.app.use("/sensor", sensorRouter.getRouter());
  }

  private handleError(): void {
    this.app.use(errorMiddleware);
  }

  public start(): void {
    this.app.listen(env().PORT, () => {
      console.log(`  ➜  [API] Local:   http://localhost:${env().PORT}`);
    });
  }
}
