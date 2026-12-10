import { IsIn, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class CreateWorldDto {
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  title!: string;

  @IsString()
  @MinLength(1)
  @MaxLength(80)
  creatorId!: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;

  @IsOptional()
  @IsIn(["private", "unlisted", "public"])
  visibility?: "private" | "unlisted" | "public";
}
