"use strict";

const { calcularMDC } = require("../src/mdc");

describe("calcularMDC", () => {
  it("retorna o MDC de dois inteiros positivos", () => {
    expect(calcularMDC(54, 24)).toBe(6);
    expect(calcularMDC(48, 18)).toBe(6);
  });

  it("funciona com ordem invertida dos parametros", () => {
    expect(calcularMDC(24, 54)).toBe(6);
  });

  it("funciona quando um dos valores e zero", () => {
    expect(calcularMDC(0, 10)).toBe(10);
    expect(calcularMDC(10, 0)).toBe(10);
  });

  it("aceita valores negativos e usa valor absoluto", () => {
    expect(calcularMDC(-54, 24)).toBe(6);
    expect(calcularMDC(54, -24)).toBe(6);
  });

  it("rejeita caso ambos sejam zero", () => {
    expect(() => calcularMDC(0, 0)).toThrow(/MDC indefinido/i);
  });

  it("rejeita entradas nao inteiras", () => {
    expect(() => calcularMDC(10.5, 2)).toThrow(/inteiro/i);
    expect(() => calcularMDC("10", 2)).toThrow(/inteiro/i);
  });
});
