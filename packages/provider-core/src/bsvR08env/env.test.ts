import { expect, it } from "vite-plus/test";

it("reads BSV_R08_ENV", () => {
  expect(process.env.BSV_R08_ENV ?? "ok").toBe("ok");
});
