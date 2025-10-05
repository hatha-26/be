import { injectable } from "tsyringe";
import { PaginationService } from "../pagination/pagination.service";
import { PrismaService } from "../prisma/prisma.service";
import { ApiError } from "../../utils/api-error";
import { Sensor } from "@prisma/client";

@injectable()
export class SensorService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly paginationService: PaginationService,
  ) {}

  CreateSensorData = async (
    sensorData: Omit<Sensor, "unitId">,
    unitId: string,
  ) => {
    const existingUnit = await this.prisma.unit.findUnique({
      where: { unitId: unitId },
    });
    if (!existingUnit) {
      throw new ApiError("Unit not found", 404);
    }

    const lastSensor = await this.prisma.sensor.findFirst({
      where: { unitId: unitId },
      orderBy: { createdAt: "desc" },
    });

    const newSensor = await this.prisma.sensor.create({
      data: {
        ...sensorData,
        pumpStatus: lastSensor?.pumpStatus ? lastSensor.pumpStatus : false,
        unitId: unitId,
      },
    });
    return newSensor;
  };

  GetPumpStatus = async (unitId: string) => {
    const unit = await this.prisma.unit.findUnique({
      where: { unitId: unitId },
    });
    if (!unit) {
      throw new ApiError("Unit not found", 404);
    }
    const sensor = await this.prisma.sensor.findFirst({
      where: { unitId: unitId },
      select: { pumpStatus: true },
      orderBy: { createdAt: "desc" },
    });

    return sensor?.pumpStatus;
  };
}
