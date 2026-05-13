"use strict";

const {
  somarMultiplosAbaixoDoLimite,
} = require("../src/soma");

describe("somarMultiplosAbaixoDoLimite", () => {
  it("calcula corretamente o caso do enunciado adaptado", () => {
    expect(somarMultiplosAbaixoDoLimite(1000, [5, 7])).toBe(156361);
  });

  it("funciona com valores limite pequenos", () => {
    expect(somarMultiplosAbaixoDoLimite(0, [5, 7])).toBe(0);
    expect(somarMultiplosAbaixoDoLimite(1, [5, 7])).toBe(0);
    expect(somarMultiplosAbaixoDoLimite(10, [5, 7])).toBe(12);
  });

  it("nao duplica multiplos em comum", () => {
    expect(somarMultiplosAbaixoDoLimite(30, [3, 5])).toBe(195);
    expect(somarMultiplosAbaixoDoLimite(30, [3, 5, 3])).toBe(195);
  });

  it("rejeita limite invalido", () => {
    expect(() => somarMultiplosAbaixoDoLimite(-1, [5, 7])).toThrow(
      /maior ou igual/i
    );
    expect(() => somarMultiplosAbaixoDoLimite(10.5, [5, 7])).toThrow(
      /inteiro/i
    );
  });

  it("rejeita divisores invalidos", () => {
    expect(() => somarMultiplosAbaixoDoLimite(10, [])).toThrow(/nao vazio/i);
    expect(() => somarMultiplosAbaixoDoLimite(10, [5, 0])).toThrow(
      /maior que zero/i
    );
    expect(() => somarMultiplosAbaixoDoLimite(10, [5, 2.5])).toThrow(
      /inteiro/i
    );
  });
});
