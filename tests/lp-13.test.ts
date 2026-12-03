import { test } from "node:test";
import assert from "node:assert/strict";
import { hasAgendamento, variantFromUrl, variants } from "@/lib/variants";
import { pixelIdForVariant, META_PIXEL_ID } from "@/lib/meta-pixels";
import { content, natalBf } from "@/lib/content";

test("lp-13: origem lp-13, layout black-friday edição natal, pixel padrão", () => {
  assert.equal(variantFromUrl("https://assessorialpha.com/lp-13?utm_source=meta"), "lp-13");
  assert.equal(hasAgendamento("lp-13"), false);
  assert.equal(pixelIdForVariant("lp-13"), META_PIXEL_ID);
  assert.equal(variants["lp-13"].layout, "black-friday");
  assert.equal(variants["lp-13"].edition, "natal");
});

test("lp-13: cronômetro até 21/12/2026 23:59 de Brasília", () => {
  const { countdown } = variants["lp-13"];
  assert.equal(Date.parse(countdown.endsAt), Date.UTC(2026, 11, 22, 2, 59, 0));
});

test("lp-13: copy da lp-12, sem nada de Black Friday", () => {
  assert.equal(natalBf.hero.subtitle, content.natal.hero.subtitle);
  assert.deepEqual(natalBf.hero.bonus, content.natal.hero.bonus);
  assert.equal(natalBf.cta, "QUERO MEU PRIMEIRO MÊS GRÁTIS");
  const all = JSON.stringify(natalBf);
  for (const banned of ["Black Friday", "40%", "20 mil", "27/11"]) assert.ok(!all.includes(banned), banned);
});
