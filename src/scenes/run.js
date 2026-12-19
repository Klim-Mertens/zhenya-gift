/* Глава 2, часть 1: «Догони Леру». Раннер в парке Семпионе.
   A и D (или ← →) по очереди — бег: чем чаще жмёшь, тем быстрее.
   Пробел / ↑ / W — прыжок, ↓ / S — пригнуться. Три сердечка.
   gap — отставание от Леры: догнала (gap ≤ WIN) — победа, отстала (gap ≥ LOSE) — заново. */
"use strict";
class RunScene extends Phaser.Scene {
  constructor() { super("run"); }
  create() {
    Save.store("run"); Sound.play("centrale"); UI.goal(""); UI.hint("");
    this.cameras.main.fadeIn(600, 0, 0, 0);
    this.bg = ParkArt.sempione();
    this.G = ParkArt.GROUND;
    this.GAP0 = 1400; this.WIN = 60; this.LOSE = 1900;  // отставание от Леры (в пикселях пути)
    this.state = "intro"; this.off = 0; this.leX = -24;   // Лера догоняет Женю сзади (слева) и обгоняет
    this.reset();
    this.keys = { up: false, down: false }; this.lastSide = null;
    World.backdrop(this, "run_bg", (g, t) => this.draw(g, t), -1000);
    const kd = e => {
      if (["Space", "ArrowUp", "KeyW"].includes(e.code)) { if (this.state === "run" && !UI.busy) { e.preventDefault(); this.jumpBuf = .12; } }
      if (["ArrowDown", "KeyS"].includes(e.code)) this.keys.down = true;
      // бег: засчитывается только чередование левой и правой клавиши (зажать одну — не поможет)
      const side = ["KeyA", "ArrowLeft"].includes(e.code) ? "L" : ["KeyD", "ArrowRight"].includes(e.code) ? "R" : null;
      if (side && !e.repeat && this.state === "run" && !UI.busy) { e.preventDefault();
        if (side !== this.lastSide) { this.tempo = Math.min(1, this.tempo + .12); this.lastSide = side; this.stepFx = .08; } }
    };
    const ku = e => { if (["ArrowDown", "KeyS"].includes(e.code)) this.keys.down = false; };
    window.addEventListener("keydown", kd); window.addEventListener("keyup", ku);
    this.events.once("shutdown", () => { window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku); });
    this.time.delayedCall(700, () => this.intro());
  }
  reset() {
    this.dist = 0; this.v = 0; this.tempo = 0; this.gap = this.GAP0; this.lv = 0; this.warnT = 0; this.stepFx = 0; this.lastSide = null; this.y = 0; this.vy = 0; this.hearts = 3; this.inv = 0; this.water = 0; this.slow = 0;
    this.obs = []; this.nextGap = 260; this.jumpBuf = 0; this.t = 0; this.cheerT = 4; this.pig = [];
  }
  tex(key) { return this.textures.get(key).getSourceImage(); }
  async intro() {
    // Лера выбегает слева, обгоняет Женю и останавливается впереди
    this.state = "intro";
    this.tweens.add({ targets: this, leX: 200, duration: 1600, ease: "Sine.easeOut" });
    await World.wait(this, 1700);
    await UI.say([
      { who: "le", text: "Женя?! Привет! Ты уже в Милане! Обнимашки потом, я на пробежке!" },
      { who: "zhs", text: "Лера! Ты бегаешь в такую рань?" },
      { who: "le", text: "Конечно! У меня через час матч, разминаюсь. Догоняй, расскажешь всё на бегу!" },
      { who: "zhs", text: "Ох... Ладно, мамины бутерброды, выручайте!" }
    ]);
    this.tweens.add({ targets: this, leX: 270, duration: 900 });
    await this.rules();
    await this.countdown();
  }
  async countdown() {
    for (const n of ["3", "2", "1"]) { UI.banner(`<div class="syl"><span>${n}</span></div>`, "chant", 600); Sound.sfx("blip", 1.6); await World.wait(this, 650); }
    Sound.sfx("whistle"); Sound.play("sprint"); this.state = "run"; UI.goal("Жми A и D по очереди — догони Леру!");
  }
  // экран правил с картинками препятствий
  rules() {
    const zh = n => this.tex(`zh_summer_side_${n}`);
    const crop = (img, sx, sy, w, h) => { const c = PK.mk(w, h); c.getContext("2d").drawImage(img, sx, sy, w, h, 0, 0, w, h); return c; };
    const slide = (() => { const c = PK.mk(16, 14); c.getContext("2d").drawImage(zh(0), 0, 0, 16, 26, 0, 0, 16, 14); return c; })();
    return UI.rules("Догони Леру!", [
      { keys: ["A", "D"], icons: [zh(0), zh(1)], text: "Быстро жми A и D по очереди — так Женя бежит. Чем чаще жмёшь, тем быстрее! Зажать одну кнопку не поможет." },
      { keys: ["Пробел"], icons: ["puddle", "bench", "dog", "scooter"].map(t => this.icon(t)), text: "Прыжок: перепрыгивай лужи, скамейки, собачек и самокатчиков." },
      { keys: ["↓"], icons: [slide, this.icon("selfie"), this.icon("branch")], text: "Пригнись (держи ↓) под селфи-палкой и низкой веткой." },
      { icons: ["water", "heart", "pigeons"].map(t => this.icon(t)), text: "Вода и сердечки — бонусы. Голуби безобидные, сами разлетятся." },
      { icons: [crop(this.tex("le_run_side_0"), 0, 0, 16, 23)], text: "3 столкновения или Лера убежала за край экрана — начинаешь заново. Догони её!" }
    ]);
  }
  // маленькая картинка препятствия для правил
  icon(type) {
    const S = { puddle: [24, 7, 0], bench: [26, 20, 1], dog: [17, 12, 2], scooter: [17, 24, 2], selfie: [36, 34, 11], branch: [30, 22, 1], water: [10, 13, 0], heart: [9, 8, 0], pigeons: [26, 7, 1] }[type];
    const [w, h, dx] = S, c = PK.mk(w, h), g = c.getContext("2d");
    const o = { type, x: dx, w: { selfie: 22, branch: 26 }[type] || 20, lo: 0 };
    const G = type === "branch" ? 44 : type === "water" ? 12 : type === "heart" ? 8 : type === "puddle" ? 3 : h - 2;
    this.drawObs(g, o, dx, G, 0);
    return c;
  }
  // ---------- препятствия ----------
  spawn() {
    const r = Math.random(), late = this.dist > 2200, x = 340;
    const add = o => this.obs.push(Object.assign({ x, vx: 0, hit: false }, o));
    if (r < .16) add({ type: "puddle", w: 20, lo: 0, hi: 3 });
    else if (r < .32) add({ type: "bench", w: 24, lo: 0, hi: 12 });
    else if (r < .46) add({ type: "dog", w: 14, lo: 0, hi: 9, vx: -25 });
    else if (r < .58) add({ type: "scooter", w: 14, lo: 0, hi: 18, vx: -55 });
    else if (r < .72) add({ type: "selfie", w: 22, lo: 13, hi: 22 });
    else if (r < .82) add({ type: "branch", w: 26, lo: 12, hi: 34 });
    else if (r < .9) { add({ type: "pigeons", w: 24, lo: 0, hi: 0, harmless: true }); }
    else add({ type: "water", w: 8, lo: Math.random() < .5 ? 2 : 26, hi: 0, pickup: true });
    // ближе к концу — связки: скамейка + бутылка над ней, или ветка сразу за лужей
    if (late && Math.random() < .35) { const o = this.obs[this.obs.length - 1]; if (o.type === "bench") add({ type: "water", x: x + 6, w: 8, lo: 26, pickup: true });
      else if (o.type === "puddle") add({ type: "branch", x: x + 70, w: 26, lo: 12, hi: 34 }); }
    if (Math.random() < .04 && this.hearts < 3) add({ type: "heart", x: x + 40, w: 8, lo: 24, pickup: true });
    this.nextGap = 120 + Math.random() * 90 + this.v * .45;
  }
  hitbox() { const slide = this.keys.down && this.y >= 0 && this.state === "run"; return { x0: 66, x1: 74, y0: this.y - (slide ? 9 : 20), y1: this.y, slide }; }
  update(time, dtMs) {
    const dt = Math.min(.05, dtMs / 1000);
    if (this.state !== "run" || UI.busy) return;
    this.t += dt;
    // темп угасает, если не жать; скорость Жени зависит от темпа
    this.tempo = Math.max(0, this.tempo - (this.tempo * .8 + .1) * dt); this.stepFx = Math.max(0, this.stepFx - dt);
    this.v = (30 + 160 * this.tempo) * (this.slow > 0 ? .6 : 1);
    this.lv = Math.min(126, 104 + this.t * .4);       // Лера понемногу разгоняется
    this.gap += (this.lv - this.v) * dt;
    this.slow = Math.max(0, this.slow - dt); this.inv = Math.max(0, this.inv - dt); this.jumpBuf = Math.max(0, this.jumpBuf - dt);
    const step = this.v * dt; this.dist += step; this.off += step;
    // прыжок и гравитация (y: 0 — земля, отрицательный — в воздухе)
    if (this.jumpBuf > 0 && this.y >= 0) { this.vy = -205; this.jumpBuf = 0; Sound.sfx("pick"); }
    if (this.y < 0 || this.vy < 0) { this.vy += (this.keys.down ? 900 : 560) * dt; this.y += this.vy * dt; if (this.y >= 0) { this.y = 0; this.vy = 0; } }
    // препятствия
    this.nextGap -= step; if (this.nextGap <= 0 && this.gap > 300) this.spawn();
    const hb = this.hitbox();
    this.obs.forEach(o => {
      o.x += o.vx * dt - step;
      if (o.hit) return;
      const ox0 = o.x, ox1 = o.x + o.w, oy0 = -(o.hi || o.lo + 8), oy1 = -o.lo;
      const over = hb.x1 > ox0 && hb.x0 < ox1 && hb.y0 < oy1 && hb.y1 > oy0;
      if (o.type === "pigeons" && Math.abs(o.x - 70) < 30) { o.hit = true; Sound.sfx("flap"); o.flyT = 0; return; }
      if (!over) return;
      if (o.pickup) { o.hit = true; if (o.type === "water") { this.water++; Sound.sfx("sparkle"); } else { this.hearts = Math.min(3, this.hearts + 1); Sound.sfx("done"); UI.toast("+1 сердечко!", 1200); } return; }
      if (this.inv > 0) return;
      o.hit = true; this.hearts--; this.inv = 1.4; this.slow = .5; Sound.sfx("wrong"); this.cameras.main.shake(180, .008);
      const oops = { puddle: "Плюх! Прямо в лужу!", bench: "Ай, скамейка!", dog: "Ой, пёсик! Извини!", scooter: "Самокатчик!", selfie: "Осторожно, селфи-палка!", branch: "Ветка! Голову береги!" }[o.type];
      if (oops) UI.toast(oops, 1200);
      if (this.hearts <= 0) this.fail();
    });
    this.obs = this.obs.filter(o => o.x > -60);
    // Лера: впереди, расстояние сокращается
    this.leX = 70 + this.gap * .143;
    this.warnT -= dt; if (this.gap > 1650 && this.warnT <= 0) { this.warnT = 3; UI.toast("Лера убегает! Жми A-D быстрее!", 1400); }
    this.cheerT -= dt; if (this.cheerT <= 0) { this.cheerT = 7 + Math.random() * 4; UI.toast(["Лера: Давай-давай!", "Лера: Дыши ровно!", "Лера: Ещё чуть-чуть!", "Лера: Ты сможешь!", "Лера: Не отставай!"][Math.floor(Math.random() * 5)], 1500); }
    // на 9-й секунде мимо проезжает Биг Лера и подбадривает
    if (!this.car && this.t > 9) this.car = { x: -70, said: false };
    if (this.car && this.car.x < 400) { this.car.x += 95 * dt;
      if (!this.car.said && this.car.x > 20) { this.car.said = true; Sound.sfx("horn"); setTimeout(() => Sound.sfx("horn"), 260); UI.toast("Биг Лера (из машины): Давайте, девчонки!!!", 2600); } }
    if (this.gap <= this.WIN) this.finish();
    else if (this.gap >= this.LOSE) this.fail(true);
  }
  async fail(lost) {
    this.state = "fail"; UI.goal("");
    await World.wait(this, 500);
    await UI.say([lost ? { who: "le", text: "Женя, ты где? Я уже у фонтана! Возвращаюсь... Жми A и D почаще, давай ещё разок!" }
      : { who: "le", text: "Женя, ты как? Цела? Отдышись и давай ещё разок, я подожду!" }]);
    this.failN = (this.failN || 0) + 1;
    if (await UI.offerSkip(this.failN, "забег")) { this.skipped = true; return this.finish(); }
    this.reset(); this.leX = 270;
    await this.countdown();
  }
  async finish() {
    this.state = "done"; UI.goal(""); Sound.sfx("done"); Sound.play("centrale");
    this.tweens.add({ targets: this, leX: 92, duration: 900 });
    // у финиша (у фонтана) ждёт Биг Лера, машина припаркована рядом
    this.blX = 340; this.parked = true; this.tweens.add({ targets: this, blX: 128, duration: 1100, ease: "Sine.easeOut" });
    await World.wait(this, 1200);
    await UI.say([
      { who: "bl", text: "Финиш! Ну вы даёте, девчонки! Я вас еле обогнала, и то на машине." },
      { who: "zhs", text: "Биг Лера! Это ты сигналила на всю улицу?" },
      { who: "bl", text: "Конечно я! Держите водичку, чемпионки." }
    ]);
    await UI.say([
      this.skipped ? { who: "le", text: "Ладно-ладно, я сбавила темп и подождала тебя! Бегать вдвоём веселее." } : { who: "le", text: "Ого, догнала! Да ты в отличной форме!" },
      { who: "zhs", text: "Уф... Это всё мамины бутерброды. И ещё немного злости на самокатчиков." },
      { who: "le", text: this.water ? `И воду по дороге собрала, ${this.water} бут.! Вот это подготовка.` : "Ха! Самокатчики тут везде, привыкай." },
    ]);
    await UI.say([{ who: "zhs", text: "Ой, а что это на скамейке? Номер участника... С кросса по Коврову?!" }]);
    await Postcards.find(this, "run");
    await UI.say([
      { who: "le", text: "Ковров? Это где?" },
      { who: "zhs", text: "Это мой родной город! Мы с братом там бежали кросс этим летом. И теперь он подкладывает мне открытки по всему Милану!" },
      { who: "le", text: "Обожаю его уже. Слушай, пошли со мной на матч! Посмотришь, как я играю. А потом сыграем один на один?" },
      { who: "zhs", text: "Один на один с защитником? Ну держись!" }
    ]);
    Save.store("match");
    this.cameras.main.fadeOut(700, 0, 0, 0);
    this.time.delayedCall(750, () => this.scene.start("match"));
  }
  // машина сбоку (вишнёвый «Фиат»), в окне — Биг Лера машет рукой
  carSide(g, x, y, s, moving) {
    const R = PK.R, OL = RK.OL, b = moving ? Math.round(Math.sin(s * 20)) * 0 + (Math.floor(s * 10) % 2) : 0;
    RK.shadeEll(g, x + 22, y + 1, 22, 2, .3);
    R(g, x, y - 12 - b, 44, 9, "#c8203a"); R(g, x + 8, y - 21 - b, 26, 10, "#c8203a"); R(g, x, y - 12 - b, 44, 2, "#e84a5a");
    R(g, x + 10, y - 19 - b, 10, 7, "#9ad0f0"); R(g, x + 22, y - 19 - b, 10, 7, "#9ad0f0");
    const head = this.tex("bl_front_0"); g.drawImage(head, 2, 0, 12, 11, x + 23, y - 21 - b, 10, 9);   // Биг Лера за рулём
    if (moving && Math.floor(s * 6) % 2) R(g, x + 33, y - 26 - b, 2, 6, "#f2c8a4");                     // машет рукой
    R(g, x + 42, y - 10 - b, 2, 3, "#fff4b0"); R(g, x, y - 10 - b, 2, 3, "#ff4040");
    RK.box(g, x, y - 12 - b, 44, 9, OL); RK.box(g, x + 8, y - 21 - b, 26, 10, OL);
    [x + 9, x + 34].forEach(cx => { PK.ell(g, cx, y - 3, 5, 5, OL); PK.ell(g, cx, y - 3, 4, 4, "#2a2a30"); PK.ell(g, cx, y - 3, 2, 2, "#a8a8b0"); });
    if (moving) for (let k = 0; k < 3; k++) PK.ell(g, x - 4 - k * 6, y - 4 - k, 2 + k, 1 + k * .5, "rgba(220,220,220,.5)");
  }
  // ---------- отрисовка ----------
  // одно препятствие: x — левый край, G — линия земли, s — время в секундах (для анимации)
  drawObs(g, o, x, G, s) {
    const R = PK.R, P = PK.P, OL = RK.OL;
      switch (o.type) {
        case "puddle": PK.ell(g, x + 10, G + 2, 11, 3, "#7ab0d8"); PK.ell(g, x + 8, G + 1, 5, 1, "#c8e4f4"); break;
        case "bench": RK.block(g, x, G - 12, 24, 3, 6, { top: "#8a5a32", front: "#6a4024" }); R(g, x, G - 18, 24, 3, "#8a5a32"); RK.box(g, x, G - 18, 24, 3, OL); R(g, x + 2, G - 3, 2, 3, "#2a2a30"); R(g, x + 20, G - 3, 2, 3, "#2a2a30"); break;
        case "dog": { const f = Math.floor(s * 10) % 2; R(g, x + 2, G - 7, 10, 5, "#c8883a"); R(g, x, G - 10, 5, 5, "#c8883a"); P(g, x + 1, G - 9, OL); R(g, x - 1, G - 7, 2, 1, "#3a2420"); R(g, x + 12, G - 9, 2, 2, "#c8883a");
          R(g, x + 3, G - 2, 2, 2 - f, "#8a5a28"); R(g, x + 9, G - 2, 2, 1 + f, "#8a5a28"); RK.box(g, x + 2, G - 7, 10, 5, OL); break; }
        case "scooter": R(g, x, G - 3, 14, 2, "#2a2a30"); R(g, x + 1, G - 18, 2, 16, "#4a4a54"); R(g, x - 1, G - 18, 6, 2, "#4a4a54"); PK.ell(g, x + 2, G - 1, 2, 2, OL); PK.ell(g, x + 12, G - 1, 2, 2, OL);
          R(g, x + 4, G - 16, 6, 9, "#3a8ac8"); PK.ell(g, x + 7, G - 19, 3, 3, "#e8b48e"); R(g, x + 4, G - 22, 6, 3, "#d8202c"); R(g, x + 5, G - 7, 2, 5, "#2a2a30"); R(g, x + 8, G - 7, 2, 5, "#2a2a30"); break;
        case "selfie": { const tx = x - 10; R(g, tx, G - 24, 7, 12, "#e86a8a"); PK.ell(g, tx + 3, G - 27, 3, 3, "#f4cca8"); R(g, tx + 1, G - 12, 2, 12, "#3a3a48"); R(g, tx + 4, G - 12, 2, 12, "#3a3a48"); R(g, tx - 1, G - 32, 9, 2, "#f2d23a");
          PK.line(g, tx + 6, G - 20, x + o.w, G - 18, "#8a8a92"); R(g, x + o.w - 1, G - 21, 4, 6, "#2a2a30"); P(g, x + o.w, G - 19, "#8ad0ff"); break; }
        case "branch": R(g, x - 9, G - 74, 6, 72, "#5a3e2a"); R(g, x - 9, G - 74, 2, 72, "#7a5a3a"); PK.ell(g, x - 6, G - 76, 16, 8, "#3f7a32");
          PK.line(g, x - 4, G - 40, x + o.w, G - 26, "#6a4a32"); PK.line(g, x - 4, G - 39, x + o.w, G - 25, "#6a4a32");
          for (let k = 0; k < 7; k++) PK.ell(g, x + k * 4, G - 30 + k * 1.4 + (k % 2) * 2, 4, 3, k % 2 ? "#4f8a3a" : "#3f7a32"); break;
        case "pigeons": for (let k = 0; k < 4; k++) { if (o.hit) { o.flyT = (o.flyT || 0) + .016; const fx = x + k * 6 + o.flyT * 40 * (k % 2 ? 1 : -1), fy = G - 3 - o.flyT * 80 - k * 4, f = Math.floor(s * 12) % 2; R(g, fx, fy, 5, 2, "#8a8a98"); R(g, fx - 2, fy - 1 - f, 3, 1, "#a8a8b8"); R(g, fx + 4, fy - 1 - f, 3, 1, "#a8a8b8"); }
          else { const px = x + k * 6, peck = Math.sin(s * 3 + k) > .6 ? 1 : 0; R(g, px, G - 4, 5, 3, "#8a8a98"); R(g, px + 4, G - 5 + peck, 2, 2, "#6a6a78"); P(g, px + 5, G - 5 + peck, OL); } } break;
        case "water": { const y = G - o.lo - 10 + Math.round(Math.sin(s * 4 + o.x * .1)); R(g, x + 2, y, 5, 9, "#8ad0ff"); R(g, x + 3, y - 2, 3, 2, "#3a6ac8"); R(g, x + 3, y + 3, 3, 3, "#f4f0e8"); RK.box(g, x + 2, y, 5, 9, "#3a6ac8"); break; }
        case "heart": { const y = G - o.lo - 8 + Math.round(Math.sin(s * 4) * 2); ["01100110", "11111111", "11111111", "01111110", "00111100", "00011000"].forEach((row, yy) => [...row].forEach((b, xx) => { if (b === "1") P(g, x + xx, y + yy, "#e84a5a"); })); break; }
      }
  }
  draw(g, t) {
    const R = PK.R, P = PK.P, OL = RK.OL, G = this.G, s = t / 1000;
    this.bg(g, this.off, t);
    // препятствия
    this.obs.forEach(o => { if (!(o.hit && (o.type === "water" || o.type === "heart"))) this.drawObs(g, o, Math.round(o.x), G, s); });
    // машина Биг Леры (дальний план, за бегунами)
    if (this.car && this.car.x < 400 && !this.parked) this.carSide(g, Math.round(this.car.x), G - 10, s, true);
    if (this.parked) { this.carSide(g, Math.round(this.blX) + 34, G - 10, s, false); g.drawImage(this.tex(Math.floor(s * 3) % 9 ? "bl_front_0" : "bl_blink"), Math.round(this.blX) - 8, G - 29); }
    // Лера впереди
    const lf = Math.floor(s * 8) % 2, lk = this.state === "intro" && this.leX >= 199 && this.leX <= 201 ? "le_run_side_0" : `le_run_side_${lf}`;
    const hop = this.obs.some(o => !o.harmless && !o.pickup && o.lo < 10 && Math.abs(o.x + o.w / 2 - this.leX) < 16) ? -9 : 0;  // Лера перепрыгивает препятствия
    g.drawImage(this.tex(hop ? "le_run_side_1" : lk), Math.round(this.leX) - 8, G - 23 + hop + (lf && this.state !== "done" ? -1 : 0));
    // Женя
    const hb = this.hitbox(), blinkOff = this.inv > 0 && Math.floor(s * 12) % 2;
    if (!blinkOff) {
      const air = this.y < 0, f = this.state === "run" && this.v > 35 ? Math.floor(this.off / 16) % 2 : 0, img = this.tex(air ? "zh_summer_side_1" : `zh_summer_side_${f}`);
      if (hb.slide) g.drawImage(img, 0, 0, 16, 26, 62, G - 14, 16, 14);
      else g.drawImage(img, 62, Math.round(G - 26 + this.y));
    }
    RK.shadeEll(g, 70, G + 1, 6, 2, .25);
    if (this.state === "intro") return;
    // интерфейс: сердечки, вода, полоса до Леры
    for (let i = 0; i < 3; i++) ["01100110", "11111111", "11111111", "01111110", "00111100", "00011000"].forEach((row, yy) => [...row].forEach((b, xx) => { if (b === "1") P(g, 6 + i * 11 + xx, 166 + yy, i < this.hearts ? "#e84a5a" : "#5a3a40"); }));
    const bx = 100, bw = 140, k = Math.max(0, Math.min(1, 1 - (this.gap - this.WIN) / (this.LOSE - this.WIN)));
    R(g, bx, 168, bw, 4, "#3a3a48"); R(g, bx, 168, bw * k, 4, "#f2c23a"); RK.box(g, bx - 1, 167, bw + 2, 6, OL);
    g.drawImage(this.tex("zh_summer_front_0"), 0, 0, 16, 12, bx + bw * k - 8, 154, 16, 12);
    g.drawImage(this.tex("le_run_front_0"), 0, 0, 16, 12, bx + bw - 8, 154, 16, 12);
    // шкала темпа и подсказка A / D над Женей, пока темп низкий
    StationArt.text(g, "ТЕМП", 42, 160, "#ffffff");
    R(g, 42, 168, 50, 4, "#3a3a48"); R(g, 42, 168, 50 * this.tempo, 4, this.tempo > .66 ? "#5ad85a" : this.tempo > .33 ? "#f2c23a" : "#e84a5a"); RK.box(g, 41, 167, 52, 6, OL);
    if (this.state === "run" && (this.tempo < .4 || this.t < 4)) {
      const blink = Math.floor(s * 6) % 2, next = this.lastSide === "L" ? "R" : "L";
      [["A", "L", 57], ["D", "R", 72]].forEach(([ch, sd, kx]) => { const on = sd === next && blink, ky = G - 48 + (on ? 1 : 0);
        R(g, kx, ky, 11, 11, on ? "#f2d23a" : "#f4ead8"); R(g, kx, ky + 11, 11, 2, "#a8906a"); RK.box(g, kx, ky, 11, 13, OL); StationArt.text(g, ch, kx + 3, ky + 3, OL); });
    }
    if (this.stepFx > 0) PK.ell(g, 60, G - 1, 3, 1, "#d8c8a0");
    R(g, 290, 166, 5, 8, "#8ad0ff"); RK.box(g, 290, 166, 5, 8, "#3a6ac8"); StationArt.text(g, String(this.water), 298, 168, "#ffffff");
  }
}
