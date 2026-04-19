
const startBtn = document.querySelector(".btn1");
const container = document.getElementById("container");
const chest = document.getElementById("chest");
const world = document.getElementById("world");
const tools = document.getElementById("tools");
const inventory = document.getElementById("bigbox");


world.style.display = "none";
tools.style.display = "none";
inventory.style.display = "none";


startBtn.addEventListener("click", () => {
  container.style.display = "none";

  world.style.display = "grid";
  tools.style.display = "flex";
  inventory.style.display = "flex";

  createWorld();

});

const rows = 10;
const cols = 10;

function createWorld() {
  world.innerHTML = "";

  for (let i = 0; i < rows * cols; i++) {
    const tile = document.createElement("div");
    tile.classList.add("tile");

    if (i < 20) {
      tile.classList.add("sky");
    } 
    else if (i < 40) {
      tile.classList.add("grass");
    } 
    else if (i < 70) {
      tile.classList.add("dirting");
    } 
    else {
      tile.classList.add("stone");
    }

    world.appendChild(tile);
  }
}

let currentTool = null;

const axe = document.getElementById("axe");
const pickaxe = document.getElementById("pickaxe");
const shovel = document.getElementById("shovel");
const sword = document.getElementById("sword");

axe.addEventListener("click", () => currentTool = "axe");
pickaxe.addEventListener("click", () => currentTool = "pickaxe");
shovel.addEventListener("click", () => currentTool = "shovel");
sword.addEventListener("click", () => currentTool = "sword");
{
  world.innerHTML = "";

  for (let i = 0; i < rows * cols; i++) {
    const tile = document.createElement("div");
    tile.classList.add("tile");

    if (i < 20) {
      tile.classList.add("sky");
    } 
    else if (i < 40) {
      tile.classList.add("grass");
    } 
    else if (i < 70) {
      tile.classList.add("dirting");
    } 
    else {
      tile.classList.add("stone");
    }

    if (i === 22 || i === 23) {
      tile.classList.remove("grass");
      tile.classList.add("fix"); 
    }

    if (i === 12 || i === 13 || i === 11 || i === 14) {
      tile.classList.remove("sky");
      tile.classList.add("spring"); 
    }

    world.appendChild(tile);
  }
}

const toolMap = {
  grass: "shovel",
  dirting: "shovel",
  stone: "pickaxe",
  fix: "axe",
  spring: "sword"
};

world.addEventListener("click", (e) => {
  const tile = e.target;

  if (!tile.classList.contains("tile")) return;

  for (let type in toolMap) {
    if (tile.classList.contains(type) && currentTool === toolMap[type]) {

      tile.classList.remove("grass", "dirting", "stone", "fix", "spring");
      tile.classList.add("sky");

    }
  }
});

function createWorld() {
  world.innerHTML = "";

  for (let i = 0; i < rows * cols; i++) {
    const tile = document.createElement("div");
    tile.classList.add("tile");

    if (i < 20) {
      tile.classList.add("sky");
    } 
    else if (i < 40) {
      tile.classList.add("grass");
    } 
    else if (i < 70) {
      tile.classList.add("dirting");
    } 
    else {
      tile.classList.add("stone");
    }

  
    if (i === 22 || i === 23) {
      tile.classList.remove("grass");
      tile.classList.add("fix");
    }

    if (i === 11 || i === 12 || i === 13 || i === 14) {
      tile.classList.remove("sky");
      tile.classList.add("spring");
    }


    if (i === 5) {
      tile.classList.add("chest");
    }

    world.appendChild(tile);
  }
}
let e =tile.classList.contains("chest");
world.addEventListener("click", (e) => {
  const tile = e.target;

  if (!tile.classList.contains("tile")) return;

  if (tile.classList.contains("chest")) {
    showResult();
    return;
  }

  for (let type in toolMap) {
    if (tile.classList.contains(type) && currentTool === toolMap[type]) {
      tile.classList.remove("grass", "dirting", "stone", "fix", "spring");
      tile.classList.add("sky");
    }
  }
});
