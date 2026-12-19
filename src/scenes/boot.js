/* Загрузка: рисуем всю графику кодом и регистрируем как текстуры Phaser. */
"use strict";
class BootScene extends Phaser.Scene {
  constructor() { super("boot"); }
  create() {
    const add = (key, cv) => { if (!this.textures.exists(key)) this.textures.addCanvas(key, cv); };
    const P = People.build();
    ["zh_home", "zh_winter"].forEach(k => { const f = P[k]; f.front.forEach((c, i) => add(`${k}_front_${i}`, c)); f.back.forEach((c, i) => add(`${k}_back_${i}`, c)); f.side.forEach((c, i) => add(`${k}_side_${i}`, c)); add(`${k}_blink`, f.blink); });
    ["pa_home", "pa_station", "ma_home", "ma_station"].forEach(k => Object.entries(P[k]).forEach(([n, c]) => add(`${k}_${n}`, c)));
    const P2 = People2.build();
    ["zh_summer", "na"].forEach(k => { const f = P2[k]; f.front.forEach((c, i) => add(`${k}_front_${i}`, c)); f.back.forEach((c, i) => add(`${k}_back_${i}`, c)); f.side.forEach((c, i) => add(`${k}_side_${i}`, c)); add(`${k}_blink`, f.blink); });
    add("na_show", P2.na.show);
    P2.gi.front.forEach((c, i) => add(`gi_front_${i}`, c)); ["idle", "blink", "eyes", "wide", "shock", "show"].forEach(n => add(`gi_${n}`, P2.gi[n]));
    const P3 = People3.build();
    ["bl", "bl_ref"].forEach(k => { const f = P3[k]; f.front.forEach((c, i) => add(`${k}_front_${i}`, c)); f.back.forEach((c, i) => add(`${k}_back_${i}`, c)); f.side.forEach((c, i) => add(`${k}_side_${i}`, c)); add(`${k}_blink`, f.blink); });
    ["le_run", "le_kit"].forEach(k => { const f = P3[k]; f.front.forEach((c, i) => add(`${k}_front_${i}`, c)); f.back.forEach((c, i) => add(`${k}_back_${i}`, c)); f.side.forEach((c, i) => add(`${k}_side_${i}`, c)); add(`${k}_blink`, f.blink); });
    add("le_kit_medal", P3.le_kit.medal);
    Food.LIST.forEach(f => add(`food_${f.id}`, Food.icon(f))); ["dolma", "carbonara", "borsch"].forEach(k => add(`dish_${k}`, Food.dish(k)));
    Items.LIST.forEach(it => { add(`item_${it.id}_0`, Items.texture(it, false)); if (it.w !== it.h) add(`item_${it.id}_1`, Items.texture(it, true)); });
    UI.speaker("zh", "Женя", People.portrait(P.zh_home.front[0]), "#f2c46a");
    UI.speaker("mama", "Мама", People.portrait(P.ma_home.idle), "#b79ae8");
    UI.speaker("papa", "Папа", People.portrait(P.pa_home.idle), "#ff7a6a");
    UI.speaker("zhw", "Женя", People.portrait(P.zh_winter.front[0]), "#f2c46a");
    UI.speaker("mamaw", "Мама", People.portrait(P.ma_station.idle), "#b79ae8");
    UI.speaker("papaw", "Папа", People.portrait(P.pa_station.idle), "#ff7a6a");
    UI.speaker("zhs", "Женя", People.portrait(P2.zh_summer.front[0]), "#f2c46a");
    UI.speaker("na", "Нарина", People.portrait(P2.na.front[0]), "#e8a07a");
    UI.speaker("gi", "Джанлука", People.portrait(P2.gi.idle), "#7ac8a0");
    UI.speaker("da", "Дана", People.portrait(DanceArt.dana().front[0]), "#ff7ac0");
    const LO = LorenzoArt.build(); LO.front.forEach((c, i) => add(`lo_front_${i}`, c)); add("lo_blink", LO.blink);
    UI.speaker("lo", "Лоренцо", People.portrait(LO.front[0]), "#7ab0ff");
    const EG = EgorArt.build(); EG.front.forEach((c, i) => add(`eg_front_${i}`, c)); EG.back.forEach((c, i) => add(`eg_back_${i}`, c));
    add("eg_blink", EG.blink); add("eg_wave", EG.wave); add("egk", EG.kid); add("egk_L", EG.kidL); add("egk_R", EG.kidR); add("egk_blink", EG.kidBlink);
    UI.speaker("eg", "Егор", People.portrait(EG.front[0]), "#e8504a");
    { const kp = PK.mk(16, 16); kp.getContext("2d").drawImage(EG.kid, 2, 0); UI.speaker("egk", "Егор, 6 лет", kp, "#f2c23a"); }
    UI.speaker("le", "Лера", People.portrait(P3.le_run.front[0]), "#8ab8f0");
    UI.speaker("bl", "Биг Лера", People.portrait(P3.bl.front[0]), "#e88ab0");
    // ?scene=home|pack|station|ride — для проверки отдельных сцен
    const q = new URLSearchParams(location.search).get("scene");
    this.scene.start(q && ["home", "pack", "station", "ride", "milan", "duomo", "kitchen", "run", "match", "duel", "street", "studio", "drive", "sunset", "transit", "redlight", "memory", "party", "credits"].includes(q) ? q : "title");
  }
}
