import {
    IsNumber,
    IsOptional
} from "class-validator";

export class CreateSensorDataDTO {
  @IsOptional()
  @IsNumber()
  humidity?: number;

  @IsOptional()
  @IsNumber()
  temperature?: number;

  @IsOptional()
  @IsNumber()
  light?: number;

  @IsOptional()
  @IsNumber()
  soilMoisture?: number;
  
}
