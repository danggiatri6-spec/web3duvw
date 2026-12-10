import { BadRequestException, ParseUUIDPipe } from "@nestjs/common";
import { WorldsController } from "./worlds.controller";
import type { WorldsService } from "./worlds.service";

describe("WorldsController", () => {
  const worlds = { list: jest.fn().mockResolvedValue([]), get: jest.fn() };
  const controller = new WorldsController(worlds as unknown as WorldsService);
  beforeEach(() => jest.clearAllMocks());

  it("rejects unsupported visibility filters", () => {
    expect(() => controller.list("secret")).toThrow(BadRequestException);
    expect(worlds.list).not.toHaveBeenCalled();
  });

  it("wraps catalogue results in a data envelope", async () => {
    worlds.list.mockResolvedValue([{ id: "world-1" }]);
    await expect(controller.list("public")).resolves.toEqual({ data: [{ id: "world-1" }] });
    expect(worlds.list).toHaveBeenCalledWith("public");
  });

  it("rejects malformed UUID route parameters", async () => {
    const pipe = new ParseUUIDPipe({ version: "4" });
    await expect(pipe.transform("not-a-uuid", { type: "param", metatype: String, data: "id" })).rejects.toBeInstanceOf(BadRequestException);
  });

  it("accepts UUID v4 route parameters", async () => {
    const pipe = new ParseUUIDPipe({ version: "4" });
    const id = "b9a2c6c1-7f44-4d84-8a8c-9c6a7f12c001";
    await expect(pipe.transform(id, { type: "param", metatype: String, data: "id" })).resolves.toBe(id);
  });

  it("delegates a validated UUID to the service", () => {
    const id = "b9a2c6c1-7f44-4d84-8a8c-9c6a7f12c001";
    controller.get(id);
    expect(worlds.get).toHaveBeenCalledWith(id);
  });
});
