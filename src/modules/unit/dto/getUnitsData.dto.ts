import { IsOptional, IsString } from "class-validator";
import { PaginationQueryParams } from "../../pagination/dto/pagination.dto";

export class GetUnitsDataDto extends PaginationQueryParams {
  @IsOptional()
  @IsString()
  readonly search?: string;
}
