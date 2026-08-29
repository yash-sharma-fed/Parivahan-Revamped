import { describe, expect, it } from "vitest";
import { isStaleBuildError } from "@/lib/errors";

describe("isStaleBuildError", () => {
  it("matches the ChunkLoadError a redeploy produces", () => {
    expect(isStaleBuildError({ name: "ChunkLoadError", message: "Loading chunk 3530 failed." })).toBe(true);
  });

  it("matches the chunk message even when the name is generic", () => {
    expect(isStaleBuildError({
      name: "Error",
      message: "Loading chunk 3530 failed.\n(error: https://example.vercel.app/_next/static/chunks/app/sos/page-67273021d07af80f.js)",
    })).toBe(true);
  });

  it("matches dynamic import failures from the same cause", () => {
    expect(isStaleBuildError({ name: "TypeError", message: "Failed to fetch dynamically imported module: /x.js" })).toBe(true);
  });

  it("leaves ordinary route errors to the normal retry path", () => {
    expect(isStaleBuildError({ name: "TypeError", message: "Cannot read properties of undefined" })).toBe(false);
    expect(isStaleBuildError({ name: "Error", message: "rule pack missing for KA" })).toBe(false);
  });

  it("tolerates an error with no message", () => {
    expect(isStaleBuildError({ name: "Error" })).toBe(false);
  });
});
