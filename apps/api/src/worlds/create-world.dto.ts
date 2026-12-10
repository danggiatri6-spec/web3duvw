import { IsIn, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

/**
 * Client-controlled world fields only.
 * The creator identity must be derived from the authenticated server principal,
 * never accepted from this request body.
 */
export class CreateWorldDto {
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  title!: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;

  @IsOptional()
  @IsIn(["private", "unlisted", "public"])
  visibility?: "private" | "unlisted" | "public";
}
