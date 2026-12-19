/* Люди главы 2: Лера (каштановое каре, невысокая, спортивная) в беговой форме и в футбольной.
   Лера ниже остальных: спрайт 16×24. */
"use strict";
window.People3 = (() => {
  const sp = (rows, pal) => PK.sprite(rows, pal);
  const HEAD = [
    "......oooo......", "....ooAAAAoo....", "...oAAaAAAAAo...", "..oAAAAAAAAAAo..", "..oAAAAAaAAAAo..",
    "..oAAaSSSSaAAo..", "..oAaSSSSSSaAo..", "..oASSSSSSSSAo..", "..oASSESSESSAo..", "..oASSESSESSAo..",
    "..oASpSSSSpSAo..", "..oAAsSrrSsAAo..", "..oAAAossoAAAo.."
  ];
  const BODY = ["..oSoTTssTToSo..", ".oSSTTTTTTTTSSo.", ".oSoTTWWWWTToSo.", ".oSoTTTTTTTToSo.", ".oSoKKKKKKKKoSo.", "..oKKKKKKKKKKo.."];
  const BACK_HEAD = HEAD.map((r, i) => i >= 5 ? (i === 12 ? "..ooAAAAAAAAoo.." : "..oAAAAAAAAAAo..") : r);
  const BACK_BODY = ["..oSoTTTTTToSo..", ".oSSTTTTTTTTSSo.", ".oSoTTTTTTTToSo.", ".oSoTTTTTTTToSo.", ".oSoKKKKKKKKoSo.", "..oKKKKKKKKKKo.."];
  const SIDE = [
    "......oooo......", "....ooAAAAoo....", "...oAAAAAAAAo...", "..oAAAAAAAAAAo..", "..oAAAAAAAAAAo..",
    "..oAAAAAAASSSo..", "..oAAAAAASSSSo..", "..oAAAAAASSESo..", "..oAAAAAASSESo..", "..oAAAAAASSSSSo.",
    "..oAAAAAASpSSo..", "..oAAAAAAsSrso..", "...oAAAAAossoo..", "....oTTTTsTo....", "....oSTTTTTo....",
    "....oSTTWTTo....", "....oSTTTTTo....", "....oSoKKKKo....", "....oKKKKKKo...."
  ];
  const LEGS = {
    stand: ["...oSSo..oSSo...", "...oSSo..oSSo...", "...oBBo..oBBo...", "...oooo..oooo..."],
    a:     ["...oSSo..oSSo...", "...oBBo..oSSo...", "...oooo..oBBo...", ".........oooo..."],
    b:     ["...oSSo..oSSo...", "...oSSo..oBBo...", "...oBBo..oooo...", "...oooo........."]
  };
  const SIDE_LEGS = {
    stand: ["....oSSoSSSo....", "....oSSoSSSo....", "....oBBBoBBBo...", "....ooooooooo..."],
    a:     ["...oSSo..oSSo...", "..oSSo....oSSo..", ".oBBBo....oBBBo.", ".ooooo....ooooo."]
  };
  const PAL = { o: "#3a2420", A: "#8a5434", a: "#a8704a", S: "#f2c8a4", s: "#d6a07e", E: "#3a2420", p: "#ee9a8a", r: "#c45a5a",
    T: "#26242a", W: "#f4f0e8", K: "#26242a", B: "#f4f0e8" };
  // футбольная форма: светлая футболка с синими полосками, синие шорты, гетры
  const KIT = Object.assign({}, PAL, { T: "#f4f0e8", W: "#3a6ac8", K: "#2a4a9a", B: "#2a2a30" });
  const blink = rows => rows.map((r, i) => i === 8 ? "..oASSSSSSSSAo.." : i === 9 ? "..oASSoSSoSSAo.." : r);
  function set(pal) {
    const F = HEAD.concat(BODY), Bk = BACK_HEAD.concat(BACK_BODY);
    const f = v => sp(F.concat(LEGS[v]), pal), b = v => sp(Bk.concat(LEGS[v]), pal), s = v => sp(SIDE.concat(SIDE_LEGS[v]), pal);
    return { front: [f("stand"), f("a"), f("b")], back: [b("stand"), b("a"), b("b")], side: [s("stand"), s("a")], blink: sp(blink(F).concat(LEGS.stand), pal) };
  }
  // ---------- Биг Лера: вторая подруга, заметно выше (16×29). Внешность пока наугад: длинные тёмные волосы, белая футболка, джинсы ----------
  const BHEAD = HEAD.map((r, i) => i >= 11 ? r.replace(/^\.\.o/, ".oA").replace(/o\.\.$/, "Ao.") : r);
  const BBODY = ["..oAoTTssTToAo..", ".oSAoTTTTTToASo.", ".oSAoTTWWTTToSo.", ".oSoTTTTTTTToSo.", ".oSoTTTTTTTToSo.", ".oSoTTTTTTTToSo.", ".oSoJJJJJJJJoSo.", "..oJJJJJJJJJJo.."];
  const BBACK = HEAD.map((r, i) => i >= 5 ? (i >= 11 ? ".oAAAAAAAAAAAAo." : "..oAAAAAAAAAAo..") : r);
  const BBODY_BACK = ["..oAAAAAAAAAAo..", ".oSAAAAAAAAAASo.", ".oSoAAAAAAAAoSo.", ".oSoTTTTTTTToSo.", ".oSoTTTTTTTToSo.", ".oSoTTTTTTTToSo.", ".oSoJJJJJJJJoSo.", "..oJJJJJJJJJJo.."];
  const L5 = "...oJJo..oJJo...";
  const BLEGS = {
    stand: [L5, L5, L5, L5, L5, L5, "...oBBo..oBBo...", "...oooo..oooo..."],
    a:     [L5, L5, L5, L5, L5, "...oBBo..oJJo...", "...oooo..oBBo...", ".........oooo..."],
    b:     [L5, L5, L5, L5, L5, "...oJJo..oBBo...", "...oBBo..oooo...", "...oooo........."]
  };
  const BPAL = { o: "#2a1c20", A: "#2a2026", a: "#4a3a46", S: "#f2c8a4", s: "#d6a07e", E: "#2a1c20", p: "#ee9a8a", r: "#c45a5a",
    T: "#f4f0e8", W: "#e85a8a", J: "#5a7ab0", B: "#f4f0e8" };
  // форма судьи: чёрная футболка с жёлтой эмблемой, чёрные шорты и гетры
  const REF = Object.assign({}, BPAL, { T: "#1e1e24", W: "#f2d23a", J: "#1e1e24", B: "#f4f0e8" });
  const BSIDE_BODY = ["...AoTTTTsTo....", "...AoTTTTTTo....", "...AoSTTTTTo....", "....oSTTWTTo....", "....oSTTTTTo....", "....oSTTTTTo....", "....oSoJJJJo....", "....oJJJJJJo...."];
  const BSIDE_LEGS = {
    stand: ["....oJJoJJJo....", "....oJJoJJJo....", "....oJJoJJJo....", "....oJJoJJJo....", "....oJJoJJJo....", "....oJJoJJJo....", "....oBBBoBBBo...", "....ooooooooo..."],
    a: ["...oJJoJJJo.....", "...oJJo.oJJo....", "..oJJo...oJJo...", "..oJJo...oJJo...", ".oJJo.....oJJo..", ".oJJo.....oJJo..", "oBBBo.....oBBBo.", "ooooo.....ooooo."]
  };
  const BSIDE_HEAD = SIDE.slice(0, 11).concat([".oAAAAAAAsSrso..", "..oAAAAAAossoo.."]);
  function bigSet(pal) {
    const F = BHEAD.concat(BBODY), Bk = BBACK.concat(BBODY_BACK);
    const f = v => sp(F.concat(BLEGS[v]), pal), b = v => sp(Bk.concat(BLEGS[v]), pal);
    const blinkF = F.map((r, i) => i === 8 ? r.replace(/E/g, "S") : i === 9 ? r.replace(/E/g, "o") : r);
    const sd = v => sp(BSIDE_HEAD.concat(BSIDE_BODY, BSIDE_LEGS[v]), pal);
    return { front: [f("stand"), f("a"), f("b")], back: [b("stand"), b("a"), b("b")], side: [sd("stand"), sd("a")], blink: sp(blinkF.concat(BLEGS.stand), pal) };
  }
  function build() {
    const out = { le_run: set(PAL), le_kit: set(KIT), bl: bigSet(BPAL), bl_ref: bigSet(REF) };
    // свисток у судьи на шее
    out.bl_ref.front.forEach(cv => { const g = cv.getContext("2d"); PK.R(g, 7, 14, 1, 2, "#c8c8d0"); PK.R(g, 7, 16, 2, 1, "#d8d8e0"); });
    // медаль на шее (после матча)
    const medal = PK.mk(16, 24); { const g = medal.getContext("2d"); g.drawImage(out.le_kit.front[0], 0, 0); PK.R(g, 6, 13, 1, 3, "#3a6ac8"); PK.R(g, 9, 13, 1, 3, "#3a6ac8"); PK.R(g, 7, 15, 2, 3, "#f2c23a"); PK.P(g, 7, 15, "#fff4a0"); }
    out.le_kit.medal = medal;
    return out;
  }
  return { build };
})();
