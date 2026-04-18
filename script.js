window.onerror = function(message, source, lineno, colno, error) {
  const errDiv = document.createElement("div");
  errDiv.style.color = "red";
  errDiv.style.padding = "20px";
  errDiv.style.border = "1px solid red";
  errDiv.style.margin = "20px";
  errDiv.style.backgroundColor = "#fff0f0";
  errDiv.innerHTML = `<strong>Error:</strong> ${message}<br>
                      <strong>Source:</strong> ${source}:${lineno}:${colno}<br>
                      <strong>Stack:</strong> ${error ? error.stack : "N/A"}`;
  document.body.prepend(errDiv);
  return false;
};

const container = document.getElementById("game-container");

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

const state = {
  myTeam: [],
  currentPlayer: null,
  currentEnemy: null,
  turn: "player",
  log: [],
  view: "map",
  gym: null,
  mapLevel: 1
};

const images = {
  bulbasaur: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
  charmander: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png",
  squirtle: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png",
  pikachu: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
  pidgey: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/16.png",
  rattata: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/19.png",
  caterpie: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10.png",
  weedle: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/13.png",
  arceus: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/493.png",
  solgaleo: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/791.png",
  lunala: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/792.png",
  zygarde: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/718.png",
  diancie: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/719.png",
  greninja: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/658.png",
  yveltal: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/717.png",
  xerneas: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/716.png",
  rayquaza_mega: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/384-mega.png",
  rayquaza_black: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/384.png"
};

// 普通宝可梦列表 (第一阶段) - HP 800-1300
const commonPokemon = [
  { id: "bulbasaur", name: "妙蛙种子", type: "草/毒", img: images.bulbasaur, hp: 1200, atk: 180, def: 120 },
  { id: "charmander", name: "小火龙", type: "火", img: images.charmander, hp: 1100, atk: 220, def: 100 },
  { id: "squirtle", name: "杰尼龟", type: "水", img: images.squirtle, hp: 1300, atk: 160, def: 160 },
  { id: "pidgey", name: "波波", type: "一般/飞行", img: images.pidgey, hp: 1000, atk: 150, def: 80 },
  { id: "rattata", name: "小拉达", type: "一般", img: images.rattata, hp: 900, atk: 180, def: 80 },
  { id: "caterpie", name: "绿毛虫", type: "虫", img: images.caterpie, hp: 800, atk: 120, def: 80 },
  { id: "weedle", name: "独角虫", type: "虫/毒", img: images.weedle, hp: 800, atk: 130, def: 70 }
];

// 第三阶段宝可梦列表 - HP 2000-3000
const stage3Pokemon = [
  { id: "bulbasaur", name: "妙蛙花", type: "草/毒", img: images.bulbasaur, hp: 2500, atk: 280, def: 200 },
  { id: "charmander", name: "喷火龙", type: "火/飞行", img: images.charmander, hp: 2800, atk: 320, def: 220 },
  { id: "squirtle", name: "水箭龟", type: "水", img: images.squirtle, hp: 3000, atk: 250, def: 300 },
  { id: "pidgeot", name: "大比鸟", type: "一般/飞行", img: images.pidgey, hp: 2200, atk: 260, def: 180 },
  { id: "raticate", name: "拉达", type: "一般", img: images.rattata, hp: 2000, atk: 300, def: 180 },
  { id: "butterfree", name: "巴大蝶", type: "虫/飞行", img: images.caterpie, hp: 2100, atk: 220, def: 160 },
  { id: "beedrill", name: "大针蜂", type: "虫/毒", img: images.weedle, hp: 2000, atk: 280, def: 150 }
];

// 传说宝可梦列表 (第三阶段) - HP 5000-6000
const legends = [
  { id: "arceus", name: "阿尔宙斯", type: "一般", img: images.arceus, hp: 5500, atk: 450, def: 300 },
  { id: "solgaleo", name: "索尔迦雷欧", type: "钢/超能", img: images.solgaleo, hp: 5200, atk: 420, def: 320 },
  { id: "lunala", name: "露奈雅拉", type: "幽灵/超能", img: images.lunala, hp: 5200, atk: 400, def: 300 },
  { id: "zygarde", name: "基格尔德", type: "龙/地面", img: images.zygarde, hp: 5300, atk: 380, def: 350 },
  { id: "diancie", name: "蒂安希", type: "岩石/妖精", img: images.diancie, hp: 5000, atk: 350, def: 400 },
  { id: "greninja", name: "甲贺忍蛙", type: "水/恶", img: images.greninja, hp: 5100, atk: 420, def: 200 },
  { id: "yveltal", name: "伊裴尔塔尔", type: "恶/飞行", img: images.yveltal, hp: 5400, atk: 410, def: 280 },
  { id: "xerneas", name: "哲尔尼亚斯", type: "妖精", img: images.xerneas, hp: 5400, atk: 400, def: 280 }
];

// Boss - HP更高
const bosses = [
  { id: "mega-rayquaza-black", name: "黑色超级烈空坐", type: "龙/飞行", img: images.rayquaza_black, hp: 6000, atk: 600, def: 400, isBoss: true },
  { id: "mega-rayquaza-history", name: "历史烈空坐超级进化", type: "龙/飞行", img: images.rayquaza_mega, hp: 6500, atk: 650, def: 450, isBoss: true }
];

let mapPoints = [];

function initMap() {
  mapPoints = [];
  let pool;
  if (state.mapLevel === 1) {
    pool = commonPokemon;
  } else if (state.mapLevel === 2) {
    pool = stage3Pokemon;
  } else {
    pool = legends;
  }

  for (let i = 0; i < 8; i++) {
    mapPoints.push({
      id: i,
      x: Math.random() * 80 + 10,
      y: Math.random() * 60 + 20,
      type: "normal",
      pokemon: clone(pool[Math.floor(Math.random() * pool.length)]),
      cleared: false
    });
  }

  mapPoints.push({
    id: 100,
    x: 20,
    y: 80,
    type: "boss",
    pokemon: clone(bosses[0]),
    cleared: false
  });
  mapPoints.push({
    id: 101,
    x: 80,
    y: 80,
    type: "boss",
    pokemon: clone(bosses[1]),
    cleared: false
  });
}

function checkMapRefresh() {
  const normalPoints = mapPoints.filter(p => p.type === "normal");
  const allCleared = normalPoints.every(p => p.cleared);

  if (allCleared) {
    if (state.mapLevel === 1) {
      alert("恭喜！进入第三阶段！更强的宝可梦出现了！");
      state.mapLevel = 2;
    } else if (state.mapLevel === 2) {
      alert("惊人！进入传说时代！传说中的宝可梦降临！");
      state.mapLevel = 3;
    } else {
      alert("恭喜你完成了全部挑战！游戏重新开始！");
      state.mapLevel = 1;
      state.myTeam = [{ id: "pikachu", name: "皮卡丘", type: "电", img: images.pikachu, hp: 1500, hpMax: 1500, atk: 200, def: 100 }];
    }
    initMap();
    renderMap();
  }
}

function formatHP(hp, max) {
  const v = Math.max(0, Math.min(1, hp / max));
  return Math.round(v * 100) + "%";
}

function renderHeader() {
  const header = document.createElement("div");
  header.className = "header-bar";

  const mapBtn = document.createElement("button");
  mapBtn.textContent = "🗺️ 地图";
  mapBtn.className = "btn-sm";
  mapBtn.onclick = () => renderMap();

  const teamBtn = document.createElement("button");
  teamBtn.textContent = "🎒 宝可梦 (" + state.myTeam.length + "/20)";
  teamBtn.className = "btn-sm";
  teamBtn.onclick = () => renderTeam();

  header.appendChild(mapBtn);
  header.appendChild(teamBtn);
  return header;
}

function renderMap() {
  state.view = "map";
  container.innerHTML = "";
  container.appendChild(renderHeader());

  const stageNames = ["", "初级宝可梦", "第三阶段", "传说时代"];
  const stageTitle = document.createElement("div");
  stageTitle.style.textAlign = "center";
  stageTitle.style.marginBottom = "10px";
  stageTitle.style.fontSize = "14px";
  stageTitle.style.color = state.mapLevel === 3 ? "#ffd700" : (state.mapLevel === 2 ? "#ff69b4" : "#87ceeb");
  stageTitle.textContent = "第 " + state.mapLevel + " 阶段：" + stageNames[state.mapLevel];
  container.appendChild(stageTitle);

  const mapArea = document.createElement("div");
  mapArea.className = "map-area";

  mapPoints.forEach(p => {
    if (p.cleared) return;

    const dot = document.createElement("div");
    dot.className = p.type === "boss" ? "map-dot boss" : "map-dot";
    dot.style.left = p.x + "%";
    dot.style.top = p.y + "%";
    if (state.mapLevel === 2) {
      dot.style.background = "#ff69b4";
      dot.style.boxShadow = "0 0 8px rgba(255, 105, 180, 0.6)";
    } else if (state.mapLevel === 3) {
      dot.style.background = "#ffd700";
      dot.style.boxShadow = "0 0 8px rgba(255, 215, 0, 0.6)";
    }
    dot.onclick = () => renderGym(p);
    mapArea.appendChild(dot);
  });

  container.appendChild(mapArea);
}

function renderGym(point) {
  state.view = "gym";
  state.gym = point;
  container.innerHTML = "";
  container.appendChild(renderHeader());

  const panel = document.createElement("div");
  panel.className = "panel";

  const title = document.createElement("div");
  title.className = "name";
  if (point.type === "boss") {
    title.textContent = "传说Boss道馆";
  } else if (state.mapLevel === 1) {
    title.textContent = "野外初级道馆";
  } else if (state.mapLevel === 2) {
    title.textContent = "第三阶段宝可梦巢穴";
  } else {
    title.textContent = "传说宝可梦巢穴";
  }

  const card = createCard(point.pokemon, () => {});
  card.style.margin = "20px auto";
  card.style.cursor = "default";
  card.style.transform = "none";

  const actions = document.createElement("div");
  actions.className = "actions";

  const fightBtn = document.createElement("button");
  fightBtn.className = "btn";
  fightBtn.textContent = "对战";
  fightBtn.onclick = () => startBattle(point.pokemon);

  const backBtn = document.createElement("button");
  backBtn.className = "btn";
  backBtn.style.background = "#666";
  backBtn.textContent = "离开";
  backBtn.onclick = () => renderMap();

  actions.appendChild(fightBtn);
  actions.appendChild(backBtn);
  panel.appendChild(title);
  panel.appendChild(card);
  panel.appendChild(actions);
  container.appendChild(panel);
}

function startBattle(enemy) {
  if (state.myTeam.length === 0) {
    alert("你没有宝可梦！送你一只皮卡丘。");
    state.myTeam.push({ id: "pikachu", name: "皮卡丘", type: "电", img: images.pikachu, hp: 1500, hpMax: 1500, atk: 200, def: 100 });
  }

  // 恢复所有宝可梦状态
  state.myTeam.forEach(p => p.hp = p.hpMax);

  state.battleTeam = state.myTeam.filter(p => p.hp > 0);
  state.currentPlayer = state.battleTeam[0];
  state.currentEnemy = clone(enemy);
  state.currentEnemy.hpMax = state.currentEnemy.hp;
  state.turn = "player";
  state.log = ["战斗开始！遭遇 " + state.currentEnemy.name];

  renderBattle();
}

function renderBattle() {
  state.view = "battle";
  container.innerHTML = "";

  const panel = document.createElement("div");
  panel.className = "panel";

  const battle = document.createElement("div");
  battle.className = "battle";

  const pv = unitView(state.currentPlayer);
  const ev = unitView(state.currentEnemy);

  battle.appendChild(pv.box);
  battle.appendChild(ev.box);

  const log = document.createElement("div");
  log.className = "log";
  log.textContent = state.log.join("  ");

  const actions = document.createElement("div");
  actions.className = "actions";

  const attackBtn = document.createElement("button");
  attackBtn.className = "btn";
  attackBtn.textContent = "攻击";

  if (state.turn !== "player") {
    attackBtn.style.opacity = "0.5";
    attackBtn.style.cursor = "not-allowed";
  }

  attackBtn.onclick = () => {
    if (state.turn !== "player") return;

    ev.box.style.opacity = "0.5";
    setTimeout(() => ev.box.style.opacity = "1", 100);

    const d = damage(state.currentPlayer, state.currentEnemy);
    state.currentEnemy.hp = Math.max(0, state.currentEnemy.hp - d);
    pushLog(state.currentPlayer.name + " 造成 " + d + " 伤害");

    ev.fill.style.width = formatHP(state.currentEnemy.hp, state.currentEnemy.hpMax);
    ev.hpText.textContent = state.currentEnemy.hp + " / " + state.currentEnemy.hpMax;

    log.textContent = state.log.join("  ");

    if (state.currentEnemy.hp <= 0) {
      renderWin();
    } else {
      attackBtn.style.opacity = "0.5";
      attackBtn.style.cursor = "not-allowed";
      endTurn(pv, ev, log);
    }
  };

  const switchBtn = document.createElement("button");
  switchBtn.className = "btn";
  switchBtn.style.background = "#666";
  switchBtn.textContent = "换人";
  if (state.turn !== "player") {
    switchBtn.style.opacity = "0.5";
    switchBtn.style.cursor = "not-allowed";
  }
  switchBtn.onclick = () => {
     if (state.turn !== "player") return;
     const next = state.battleTeam.find(p => p.hp > 0 && p !== state.currentPlayer);
     if (next) {
       state.currentPlayer = next;
       pushLog("去吧 " + next.name + "!");
       renderBattle();
     } else {
       pushLog("没有其他可用的宝可梦了！");
       log.textContent = state.log.join("  ");
     }
  };

  actions.appendChild(attackBtn);
  actions.appendChild(switchBtn);

  panel.appendChild(battle);
  panel.appendChild(actions);
  panel.appendChild(log);
  container.appendChild(panel);
}

function endTurn(pv, ev, log) {
  state.turn = "enemy";
  setTimeout(() => {
    if (state.currentEnemy.hp <= 0) return;

    pv.box.style.opacity = "0.5";
    setTimeout(() => pv.box.style.opacity = "1", 100);

    const d = damage(state.currentEnemy, state.currentPlayer);
    state.currentPlayer.hp = Math.max(0, state.currentPlayer.hp - d);
    pushLog(state.currentEnemy.name + " 造成 " + d + " 伤害");

    pv.fill.style.width = formatHP(state.currentPlayer.hp, state.currentPlayer.hpMax);
    pv.hpText.textContent = state.currentPlayer.hp + " / " + state.currentPlayer.hpMax;

    log.textContent = state.log.join("  ");

    if (state.currentPlayer.hp <= 0) {
      const next = state.battleTeam.find(p => p.hp > 0);
      if (next) {
        state.turn = "switching";
        pushLog(state.currentPlayer.name + " 倒下了！");

        setTimeout(() => {
           state.currentPlayer = next;
           state.turn = "player";
           pushLog("去吧 " + next.name + "!");
           renderBattle();
        }, 1000);
      } else {
        pushLog("你眼前一黑...");
        setTimeout(() => {
          alert("全军覆没！");
          renderMap();
        }, 1000);
      }
    } else {
      state.turn = "player";
      renderBattle();
    }
  }, 500);
}

function renderWin() {
  container.innerHTML = "";
  const panel = document.createElement("div");
  panel.className = "panel";

  const title = document.createElement("div");
  title.className = "name";
  title.textContent = "胜利！";

  const msg = document.createElement("div");
  msg.textContent = "是否使用信念球捕捉？";
  msg.style.textAlign = "center";
  msg.style.marginBottom = "16px";

  const actions = document.createElement("div");
  actions.className = "actions";

  const catchBtn = document.createElement("button");
  catchBtn.className = "btn";
  catchBtn.textContent = "投掷信念球";
  catchBtn.onclick = () => {
    if (state.myTeam.length >= 20) {
      alert("背包已满（20只），无法捕捉！");
      state.gym.cleared = true;
      checkMapRefresh();
      renderMap();
      return;
    }
    catchBtn.textContent = "捕捉中...";
    setTimeout(() => {
      const success = Math.random() > 0.3;
      if (success) {
        alert("捕捉成功！❤️");
        const newMember = clone(state.currentEnemy);
        newMember.hp = newMember.hpMax;
        state.myTeam.push(newMember);
      } else {
        alert("捕捉失败，它逃跑了！");
      }
      state.gym.cleared = true;
      checkMapRefresh();
      renderMap();
    }, 1000);
  };

  const leaveBtn = document.createElement("button");
  leaveBtn.className = "btn";
  leaveBtn.textContent = "离开";
  leaveBtn.onclick = () => {
    state.gym.cleared = true;
    checkMapRefresh();
    renderMap();
  };

  actions.appendChild(catchBtn);
  actions.appendChild(leaveBtn);

  panel.appendChild(title);
  panel.appendChild(msg);
  panel.appendChild(actions);
  container.appendChild(panel);
}

function renderTeam() {
  state.view = "team";
  container.innerHTML = "";
  container.appendChild(renderHeader());

  const panel = document.createElement("div");
  panel.className = "panel";

  const title = document.createElement("div");
  title.className = "name";
  title.textContent = "我的背包 (" + state.myTeam.length + "/20)";

  const grid = document.createElement("div");
  grid.className = "grid";

  if (state.myTeam.length === 0) {
    const empty = document.createElement("div");
    empty.textContent = "背包空空如也...";
    panel.appendChild(empty);
  } else {
    state.myTeam.forEach(p => {
      const card = createCard(p, () => {});
      const hpText = document.createElement("div");
      hpText.style.fontSize = "12px";
      hpText.style.color = "#eee";
      hpText.textContent = "HP: " + p.hp + "/" + p.hpMax;

      const stats = document.createElement("div");
      stats.style.fontSize = "10px";
      stats.style.color = "#aaa";
      stats.textContent = "ATK:" + p.atk + " DEF:" + p.def;

      card.appendChild(hpText);
      card.appendChild(stats);
      grid.appendChild(card);
    });
    panel.appendChild(grid);
  }

  const backBtn = document.createElement("button");
  backBtn.className = "btn";
  backBtn.style.marginTop = "16px";
  backBtn.textContent = "返回地图";
  backBtn.onclick = () => renderMap();

  panel.appendChild(backBtn);
  container.appendChild(panel);
}

function createCard(item, onClick) {
  const el = document.createElement("div");
  el.className = "card";

  const avatar = document.createElement("img");
  avatar.className = "avatar-img";
  avatar.src = item.img;
  avatar.alt = item.name;

  const name = document.createElement("div");
  name.className = "name";
  name.textContent = item.name;

  const type = document.createElement("div");
  type.className = "type";
  type.textContent = item.type;

  el.appendChild(avatar);
  el.appendChild(name);
  el.appendChild(type);

  el.addEventListener("click", () => onClick(item));
  return el;
}

function unitView(unit) {
  const box = document.createElement("div");
  box.className = "unit";

  const avatar = document.createElement("img");
  avatar.className = "avatar-img-battle";
  avatar.src = unit.img;

  const info = document.createElement("div");

  const name = document.createElement("div");
  name.className = "name";
  name.textContent = unit.name;

  const type = document.createElement("div");
  type.className = "type";
  type.textContent = unit.type;

  const hpBar = document.createElement("div");
  hpBar.className = "hp";
  const fill = document.createElement("span");
  fill.style.width = formatHP(unit.hp, unit.hpMax);
  hpBar.appendChild(fill);

  const hpText = document.createElement("div");
  hpText.style.fontSize = "12px";
  hpText.style.textAlign = "right";
  hpText.style.marginTop = "4px";
  hpText.textContent = unit.hp + " / " + unit.hpMax;

  info.appendChild(name);
  info.appendChild(type);
  info.appendChild(hpBar);
  info.appendChild(hpText);

  box.appendChild(avatar);
  box.appendChild(info);

  return { box, fill, hpText };
}

function damage(from, to) {
  const base = from.atk;
  const variance = Math.random() * 10 - 5;
  const raw = base + variance;
  const dmg = raw * (100 / (100 + to.def));
  return Math.max(1, Math.round(dmg));
}

function pushLog(text) {
  state.log.unshift(text);
  if (state.log.length > 6) state.log.pop();
}

document.addEventListener("DOMContentLoaded", () => {
  try {
    state.myTeam = [{ id: "pikachu", name: "皮卡丘", type: "电", img: images.pikachu, hp: 1500, hpMax: 1500, atk: 200, def: 100 }];
    initMap();
    renderMap();
  } catch (e) {
    console.error(e);
    document.body.innerHTML = "<h1>启动失败</h1><p>" + e.message + "</p>";
  }
});
