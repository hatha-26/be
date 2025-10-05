import { Prisma } from "@prisma/client";
import { injectable } from "tsyringe";
import { ApiError } from "../../utils/api-error";
import { PaginationService } from "../pagination/pagination.service";
import { PrismaService } from "../prisma/prisma.service";
import { CreateUnitDTO } from "./dto/createUnit.dto";
import { GetUnitDataDto } from "./dto/getUnitData.dto";
import { GetUnitsDataDto } from "./dto/getUnitsData.dto";
import { UpdateUnitDTO } from "./dto/updateUnit.dto";

@injectable()
export class UnitService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly paginationService: PaginationService,
  ) {}

  createUnit = async (unitData: CreateUnitDTO) => {
    const validateName = await this.prisma.unit.findFirst({
      where: { name: unitData.name },
    });
    if (validateName) {
      throw new ApiError("Unit name already exists", 400);
    }
    const validateId = await this.prisma.unit.findUnique({
      where: { unitId: unitData.unitId },
    });
    if (validateId) {
      throw new ApiError("Unit ID already exists", 400);
    }
    const newUnit = await this.prisma.unit.create({
      data: unitData,
    });
    const newSensor = await this.prisma.sensor.create({
      data: {
        unitId: newUnit.unitId,
        humidity: -1,
        temperature: -1,
        light: -1,
        soilMoisture: -1,
      },
    });
    return newUnit;
  };

  getUnitById = async (unitId: GetUnitDataDto) => {
    const data = await this.prisma.unit.findUnique({
      where: { unitId: unitId.unitId },
      include: {
        Sensor: { orderBy: { createdAt: "desc" }, take: 1 },
      },
    });
    if (!data) {
      throw new ApiError("Unit not found", 404);
    }
    const validateData = { ...data };
    if (validateData.Sensor[0])
      validateData.Sensor[0].humidity = validateData.display_humidity
        ? validateData.Sensor[0].humidity
        : -1;
    validateData.Sensor[0].temperature = validateData.display_temperature
      ? validateData.Sensor[0].temperature
      : -1;
    validateData.Sensor[0].light = validateData.display_light
      ? validateData.Sensor[0].light
      : -1;
    validateData.Sensor[0].soilMoisture = validateData.display_soilMoisture
      ? validateData.Sensor[0].soilMoisture
      : -1;
    return validateData;
  };

  getUnits = async (dto: GetUnitsDataDto) => {
    const whereClause: Prisma.UnitWhereInput = {};
    if (dto.search) {
      whereClause.name = { contains: dto.search, mode: "insensitive" };
    }
    let paginationArgs: Prisma.UnitFindManyArgs = {};
    if (!dto.all) {
      paginationArgs = {
        skip: (dto.page - 1) * dto.take,
        take: dto.take,
      };
    }
    if (dto.sortBy && ["name", "createdAt", "updatedAt"].includes(dto.sortBy)) {
      paginationArgs.orderBy = {
        [dto.sortBy]: dto.sortOrder,
      };
    }

    const data = await this.prisma.unit.findMany({
      where: whereClause,
      ...paginationArgs,
      include: {
        Sensor: {
          orderBy: { createdAt: "desc" },
          take: 1,
        },
      },
    });
    const validateData = data.map((unit) => {
      const newUnit = { ...unit };
      if (newUnit.Sensor[0])
        newUnit.Sensor[0].humidity = newUnit.display_humidity
          ? newUnit.Sensor[0].humidity
          : -1;
      newUnit.Sensor[0].temperature = newUnit.display_temperature
        ? newUnit.Sensor[0].temperature
        : -1;
      newUnit.Sensor[0].light = newUnit.display_light
        ? newUnit.Sensor[0].light
        : -1;
      newUnit.Sensor[0].soilMoisture = newUnit.display_soilMoisture
        ? newUnit.Sensor[0].soilMoisture
        : -1;
      return newUnit;
    });

    const totalCount = await this.prisma.unit.count({ where: whereClause });
    return {
      data: validateData,
      meta: this.paginationService.generateMeta({
        page: dto.page,
        take: dto.all ? totalCount : dto.take,
        count: totalCount,
      }),
    };
  };

  updateUnit = async (unitId: string, updateData: UpdateUnitDTO) => {
    const existingUnit = await this.prisma.unit.findUnique({
      where: { unitId },
    });
    if (!existingUnit) {
      throw new ApiError("Unit not found", 404);
    }
    if (updateData.name) {
      const validateName = await this.prisma.unit.findFirst({
        where: { name: updateData.name, NOT: { unitId } },
      });
      if (validateName) {
        throw new ApiError("Unit name already exists", 400);
      }
    }
    if (updateData.unitId) {
      const validateId = await this.prisma.unit.findFirst({
        where: { unitId: updateData.unitId, NOT: { unitId } },
      });
      if (validateId) {
        throw new ApiError("Unit ID already exists", 400);
      }
    }
    const updatedUnit = await this.prisma.unit.update({
      where: { unitId },
      data: updateData,
    });
    return updatedUnit;
  };

  deleteUnit = async (unitId: string) => {
    const existingUnit = await this.prisma.unit.findUnique({
      where: { unitId },
    });
    if (!existingUnit) {
      throw new ApiError("Unit not found", 404);
    }
    await this.prisma.sensor.deleteMany({
      where: { unitId },
    });
    await this.prisma.unit.delete({
      where: { unitId },
    });
    return { message: "Unit deleted successfully" };
  };
}
