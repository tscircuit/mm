import { expect, test } from "bun:test"
import mm, { mil2mm, mmStr } from "../index.ts"

// U+00B5 (micro sign), U+03BC (Greek mu), and the ASCII fallback.
for (const unit of ["µm", "μm", "um"]) {
  test(`convert micrometers written as ${unit}`, () => {
    expect(mm(`100${unit}`)).toBe(0.1)
    expect(mm(`1000 ${unit}`)).toBe(mm("1mm"))
    expect(mm(`-12.5${unit}`)).toBeCloseTo(-0.0125, 12)
    expect(mmStr(`35${unit}`)).toBe("0.035mm")
    expect(mil2mm(`25.4${unit}`)).toBeCloseTo(mil2mm(1), 12)
  })
}

test("distinguish micrometers from meters and unsupported units", () => {
  expect(mm("100m")).toBe(100_000)
  expect(mm("100mm")).toBe(100)
  expect(() => mm("100µmm")).toThrow("Unsupported unit")
  expect(() => mm("100μmm")).toThrow("Unsupported unit")
})
