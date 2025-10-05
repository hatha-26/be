import { IsNotEmpty, IsString } from "class-validator";

export class GetUnitDataDto {
  @IsNotEmpty()
  @IsString()
  readonly unitId!: string;
}
