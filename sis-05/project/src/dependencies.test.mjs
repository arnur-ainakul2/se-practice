import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const packageJson = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8")
);

describe("R3: dependency scope", () => {
  it("R3: does not install the unused Supabase client", () => {
    expect(packageJson.dependencies).not.toHaveProperty("@supabase/supabase-js");
  });
});
