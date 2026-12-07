import { test } from "node:test";
import assert from "node:assert/strict";
import { telefoneSchema, partialTelefoneSchema } from "../lib/validation";

test("telefone BR válido em E.164", () => {
  assert.equal(telefoneSchema.safeParse("+5561999999999").success, true);
});

test("telefone BR com dígitos a menos é inválido", () => {
  assert.equal(telefoneSchema.safeParse("+5561999999").success, false);
  assert.equal(telefoneSchema.safeParse("+55619999").success, false);
});

test("telefone com dígitos a mais é inválido", () => {
  assert.equal(telefoneSchema.safeParse("+5561996027742444444").success, false);
  assert.equal(partialTelefoneSchema.safeParse("+5561996027742444444").success, false);
});

test("outro DDI respeita o tamanho do país", () => {
  assert.equal(telefoneSchema.safeParse("+12025550123").success, true);
  assert.equal(telefoneSchema.safeParse("+120255501234").success, false);
  assert.equal(telefoneSchema.safeParse("+351912345678").success, true);
});

test("mais de 20 caracteres é rejeitado", () => {
  assert.equal(telefoneSchema.safeParse("+55 (61) 99999-9999 99").success, false);
});
