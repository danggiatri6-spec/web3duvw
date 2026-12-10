import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { CreateWorldDto } from "./create-world.dto";

describe("CreateWorldDto", () => {
  it("accepts client-editable world fields", async () => {
    const dto = plainToInstance(CreateWorldDto, {
      title: "Community Plaza",
      description: "A shared public space",
      visibility: "public",
    });

    await expect(validate(dto, { whitelist: true, forbidNonWhitelisted: true })).resolves.toHaveLength(0);
  });

  it("rejects creatorId supplied by the client", async () => {
    const dto = plainToInstance(CreateWorldDto, {
      title: "Community Plaza",
      creatorId: "attacker-controlled-id",
    });

    const errors = await validate(dto, { whitelist: true, forbidNonWhitelisted: true });
    expect(errors.map((error) => error.property)).toContain("creatorId");
  });
});
