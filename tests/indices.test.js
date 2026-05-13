"use strict";

const { obterIndicesMaiorEMenor } = require("../src/indices");

describe("obterIndicesMaiorEMenor", () => {
  it("retorna os indices corretos", () => {
    const array = [12, 4, 18, 7, -3, 15];
    expect(obterIndicesMaiorEMenor(array)).toEqual({
      indiceMaior: 2,
      indiceMenor: 4,
    });
  });

  it("funciona com array de um elemento", () => {
    expect(obterIndicesMaiorEMenor([99])).toEqual({
      indiceMaior: 0,
      indiceMenor: 0,
    });
  });

  it("rejeita array vazio", () => {
    expect(() => obterIndicesMaiorEMenor([])).toThrow(/vazio/i);
  });

  it("rejeita argumento que nao e array", () => {
    expect(() => obterIndicesMaiorEMenor("1,2,3")).toThrow(/array/i);
  });

  it("rejeita valores repetidos", () => {
    expect(() => obterIndicesMaiorEMenor([1, 3, 2, 3])).toThrow(/repetidos/i);
  });

  it("rejeita valores nao numericos", () => {
    expect(() => obterIndicesMaiorEMenor([1, "2", 3])).toThrow(
      /numeros finitos/i
    );
  });
});
