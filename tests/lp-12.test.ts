import { test } from "node:test";
import assert from "node:assert/strict";
import { hasAgendamento, variantFromUrl, variants } from "@/lib/variants";
import { pixelIdForVariant, META_PIXEL_ID } from "@/lib/meta-pixels";
import { content } from "@/lib/content";

test("lp-12: origem lp-12, sem agendamento, pixel padrão", () => {
  assert.equal(variantFromUrl("https://assessorialpha.com/lp-12?utm_source=meta"), "lp-12");
  assert.equal(hasAgendamento("lp-12"), false);
  assert.equal(pixelIdForVariant("lp-12"), META_PIXEL_ID);
  assert.equal(META_PIXEL_ID, "348950488264714");
});

test("lp-12: cronômetro fixo em 21/12/2026 23:59:59 de Brasília", () => {
  const { countdown } = variants["lp-12"];
  assert.equal(countdown.endsAt, "2026-12-21T23:59:59-03:00");
  assert.equal(Date.parse(countdown.endsAt), Date.UTC(2026, 11, 22, 2, 59, 59));
});

test("lp-12: depoimentos com os vídeos das outras LPs, CTA único", () => {
  assert.ok(content.testimonials.videos.length > 0);
  assert.equal(content.natal.cta, "QUERO MEU PRIMEIRO MÊS GRÁTIS");
});
