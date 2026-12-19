/* Переход главы 2 → 3: Женя, Лера и Биг Лера идут вечером по набережной Навильи к студии Даны.
   По дороге — обещанное фисташковое джелато (по желанию). Вход в студию — дверь справа. */
"use strict";
class StreetScene extends Phaser.Scene {
  constructor() { super("street"); }
  create() {
    Save.store("street"); Sound.play("centrale"); UI.goal(""); UI.hint("");
    this.cameras.main.fadeIn(700, 0, 0, 0);
    World.backdrop(this, "nav_bg", NavigliArt.make(), -1000);
    this.zh = World.player(this, World.frameKeys("zh_summer"), 16, 124);
    this.zh.face("side", false); this.zh.frozen = true;
    // набережная: сверху дома (кроме двери студии), снизу перила; киоск — препятствие
    this.zh.blockers = [[0, 0, 274, 104], [298, 0, 22, 104], [274, 0, 24, 96], [90, 0, 34, 110], [0, NavigliArt.RAIL - 6, 320, 40], [0, 0, 2, 180], [318, 0, 2, 180]];
    this.leF = World.follower(this, World.frameKeys("le_kit"), this.zh, 4, 126, 22);
    this.blF = World.follower(this, World.frameKeys("bl"), this.zh, -10, 128, 42);   // Биг Лера идёт следом за Лерой
    this.gelato = false; this.cardImg = Postcards.placeItem(this, "video", 160, 138);
    this.inter = World.interactions(this, this.zh, [
      { x: 107, y: 122, r: 24, label: "взять джелато", task: "фисташковое джелато", enabled: () => !this.gelato, use: () => this.buyGelato() },
      { x: 286, y: 106, r: 22, label: "войти в студию Даны", use: () => this.enter() },
      { x: 160, y: 132, r: 18, label: "что это на перилах?", task: "что-то висит на перилах", markDy: 26, enabled: () => !this.cardGot, use: () => this.findCard() },
      { x: 200, y: 136, r: 18, label: "посмотреть на канал", task: "посмотреть на канал", use: () => UI.say([
        { who: "zhs", text: "Какая красота! Огоньки прямо в воде отражаются." },
        { who: "le", text: "Это Навильи, старые каналы. По ним раньше возили мрамор для Дуомо." },
        { who: "bl", text: "А летом тут сидят прямо на набережной, свесив ноги. Как-нибудь устроим так втроём!" }]) }
    ]);
    this.time.delayedCall(800, async () => {
      await UI.say([
        { who: "le", text: "Ну что, чемпионка, как и обещала: джелато с меня! Киоск прямо по пути." },
        { who: "bl", text: "А я, как честный судья, тоже иду за джелато. Свисток сдала, теперь я просто Лера. Большая!" },
        { who: "zhs", text: "Ноги после футбола гудят... Но ради фисташкового я дойду куда угодно." },
        { who: "le", text: "А потом к Дане! Студия в конце набережной, где розовая вывеска." }
      ]);
      this.zh.frozen = false; this.updGoal();
    });
  }
  updGoal() { UI.goal(this.gelato ? "Иди к студии Даны: дверь с розовой вывеской справа" : "Джелато у киоска или сразу к студии Даны (справа)"); }
  async findCard() {
    this.cardGot = true; this.zh.frozen = true; if (this.cardImg) this.cardImg.destroy();
    await UI.say([{ who: "zhs", text: "Не может быть... Мой старый телефон! На нём же те самые видео с братом!" }, { who: "le", text: "Какие видео? Тут опять открытка!" }, { who: "bl", text: "Читай вслух, мы же умрём от любопытства!" }]);
    await Postcards.find(this, "video");
    await UI.say([{ who: "le", text: "Ну и что там было? Ты красная, как помидор!" }, { who: "zhs", text: "Тебе лучше не знать. Скажу только: мой брат — мастер... попы. Долгая история!" }, { who: "bl", text: "Ахаха! Теперь я обязана увидеть это видео." }]);
    await Postcards.cameo(this, 250, 112, false);
    await UI.say([{ who: "le", text: "Слушай, а вон тот парень у студии тебе не машет?" }, { who: "zhs", text: "Где?! Уже нет... Это точно Егор!" }]);
    this.zh.frozen = false; this.updGoal();
  }
  async buyGelato() {
    this.gelato = true; this.zh.frozen = true; Sound.sfx("pick");
    await UI.say([
      { who: "le", text: "Due pistacchio, per favore! Два фисташковых — победительнице и проигравшей." },
      { who: "bl", text: "Tre! Судье тоже положено!" },
      { who: "zhs", text: "Мм! Вкуснее победы только мороженое после победы." },
      { who: "le", text: "Не зазнавайся! В следующий раз я тебе пять голов забью." }
    ]);
    UI.toast("Фисташковое джелато ★", 1600); this.zh.frozen = false; this.updGoal();
  }
  async enter() {
    this.zh.frozen = true; UI.goal("");
    await UI.say([
      { who: "le", text: "Пришли! Дана, наверное, уже включила музыку. Слышишь бочку?" },
      { who: "bl", text: "Всё, я тоже танцую! Только сначала посмотрю, как вы стараетесь." },
      { who: "zhs", text: "Слышу! Ноги сами в пляс пошли." }
    ]);
    Sound.sfx("door");
    this.cameras.main.fadeOut(600, 0, 0, 0);
    this.time.delayedCall(650, () => this.scene.start("studio"));
  }
  update(time, dt) { this.zh.update(dt); this.leF.update(dt); this.blF.update(dt); this.inter.update(); }
}
