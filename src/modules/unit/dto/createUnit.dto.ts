import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsNumber,
  IsBoolean,
  MinLength,
  MaxLength,
} from "class-validator";
import { ApiError } from "../../../utils/api-error";
import { Transform } from "class-transformer";

export class CreateUnitDTO {
  @IsNotEmpty()
  @IsString()
  @Transform(({ value }) => value.trim())
  @MinLength(3)
  @MaxLength(20)
  name!: string;

  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @MaxLength(20)
  unitId!: string;

  @IsOptional()
  @IsString()
  description!: string;

  @IsNotEmpty()
  @IsBoolean()
  display_humidity!: boolean;

  @IsNotEmpty()
  @IsBoolean()
  display_temperature!: boolean;

  @IsNotEmpty()
  @IsBoolean()
  display_light!: boolean;

  @IsNotEmpty()
  @IsBoolean()
  display_soilMoisture!: boolean;

  @IsOptional()
  @IsNumber()
  top_range_humidity?: number;

  @IsOptional()
  @IsNumber()
  top_range_temperature?: number;

  @IsOptional()
  @IsNumber()
  top_range_light?: number;

  @IsOptional()
  @IsNumber()
  top_range_soilMoisture?: number;

  @IsOptional()
  @IsNumber()
  bottom_range_humidity?: number;

  @IsOptional()
  @IsNumber()
  bottom_range_temperature?: number;

  @IsOptional()
  @IsNumber()
  bottom_range_light?: number;

  @IsOptional()
  @IsNumber()
  bottom_range_soilMoisture?: number;

  validateRanges() {
    if (!this.display_humidity) {
      this.top_range_humidity = null as any;
      this.bottom_range_humidity = null as any;
    }
    if (!this.display_temperature) {
      this.top_range_temperature = null as any;
      this.bottom_range_temperature = null as any;
    }
    if (!this.display_light) {
      this.top_range_light = null as any;
      this.bottom_range_light = null as any;
    }
    if (!this.display_soilMoisture) {
      this.top_range_soilMoisture = null as any;
      this.bottom_range_soilMoisture = null as any;
    }

    if (
      this.top_range_humidity != null &&
      this.bottom_range_humidity != null &&
      this.bottom_range_humidity > this.top_range_humidity
    ) {
      throw new ApiError(
        "bottom_range_humidity must be less than or equal to top_range_humidity",
        500,
      );
    }
    if (
      this.top_range_temperature != null &&
      this.bottom_range_temperature != null &&
      this.bottom_range_temperature > this.top_range_temperature
    ) {
      throw new ApiError(
        "bottom_range_temperature must be less than or equal to top_range_temperature",
        500,
      );
    }
    if (
      this.top_range_light != null &&
      this.bottom_range_light != null &&
      this.bottom_range_light > this.top_range_light
    ) {
      throw new ApiError(
        "bottom_range_light must be less than or equal to top_range_light",
        500,
      );
    }
    if (
      this.top_range_soilMoisture != null &&
      this.bottom_range_soilMoisture != null &&
      this.bottom_range_soilMoisture > this.top_range_soilMoisture
    ) {
      throw new ApiError(
        "bottom_range_soilMoisture must be less than or equal to top_range_soilMoisture",
        500,
      );
    }
  }
}
