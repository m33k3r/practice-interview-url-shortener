import { it, expect } from "vitest";
import * as domain from "./domain";
it("builds a visit path", () =>
  expect(domain.shortPath("ui")).toBe("/api/go/ui"));
