const inputName = document.getElementById("inputName");
const inputImg = document.getElementById("inputImg");
const inputRarity = document.getElementById("inputRarity");
const inputRepeat = document.getElementById("inputRepeat");
const btnAdd = document.getElementById("btnAdd");
const searchInput = document.getElementById("searchInput");
const grid = document.getElementById("grid");
const statTotal = document.getElementById("statTotal");
const statDup = document.getElementById("statDup");
const statUnique = document.getElementById("statUnique");
const toastEl = document.getElementById("toast");

function updateStats() {
  const all = grid.querySelectorAll(".card").length;
  const dup = grid.querySelectorAll('.card[data-repeat="true"]').length;
  statTotal.textContent = all;
  statDup.textContent = dup;
  statUnique.textContent = all - dup;
}

function checkEmpty() {
  const has = grid.querySelector(".card");
  const emp = grid.querySelector(".empty");
  if (!has && !emp) {
    const d = document.createElement("div");
    d.className = "empty";
    d.textContent = "Nenhum item ainda. Adicione o primeiro!";
    grid.appendChild(d);
  } else if (has && emp) {
    emp.remove();
  }
}

let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2000);
}

function rarityClass(r) {
  return (
    { Comum: "comum", Raro: "raro", Épico: "epico", Lendário: "lendario" }[r] ||
    "comum"
  );
}

function buildCard(name, imgUrl, rarity, isRepeat) {
  const card = document.createElement("div");
  card.className = "card";
  card.dataset.name = name.toLowerCase();
  card.dataset.repeat = isRepeat;

  const imgWrap = document.createElement("div");
  imgWrap.className = "card-img";
  if (imgUrl) {
    const img = document.createElement("img");
    img.src = imgUrl;
    img.alt = name;
    img.onerror = () => {
      img.remove();
      imgWrap.textContent = "🃏";
    };
    imgWrap.appendChild(img);
  } else {
    imgWrap.textContent = "🃏";
  }
  card.appendChild(imgWrap);

  const body = document.createElement("div");
  body.className = "card-body";

  const cardName = document.createElement("div");
  cardName.className = "card-name";
  cardName.textContent = name;
  body.appendChild(cardName);

  const meta = document.createElement("div");
  meta.className = "card-meta";
  const bRarity = document.createElement("span");
  bRarity.className = `badge ${rarityClass(rarity)}`;
  bRarity.textContent = rarity;
  meta.appendChild(bRarity);
  if (isRepeat) {
    const bRep = document.createElement("span");
    bRep.className = "badge rep";
    bRep.textContent = "Repetido";
    meta.appendChild(bRep);
  }
  body.appendChild(meta);

  const actions = document.createElement("div");
  actions.className = "card-actions";

  const btnFav = document.createElement("button");
  btnFav.className = "btn-sm btn-fav";
  btnFav.textContent = "★ Fav";
  btnFav.onclick = () => {
    card.classList.toggle("is-fav");
    toast(card.classList.contains("is-fav") ? "Favoritado!" : "Desfavoritado");
  };

  const btnTrade = document.createElement("button");
  btnTrade.className = "btn-sm btn-trade";
  btnTrade.textContent = "⇄ Troca";
  btnTrade.onclick = () => {
    card.classList.toggle("is-trade");
    toast(
      card.classList.contains("is-trade")
        ? "Marcado p/ troca"
        : "Removido da troca",
    );
  };

  const btnDel = document.createElement("button");
  btnDel.className = "btn-sm";
  btnDel.textContent = "🗑";
  btnDel.onclick = () => {
    card.remove();
    checkEmpty();
    updateStats();
    toast("Item removido");
  };

  actions.appendChild(btnFav);
  actions.appendChild(btnTrade);
  actions.appendChild(btnDel);
  body.appendChild(actions);
  card.appendChild(body);
  return card;
}

function addItem() {
  const name = inputName.value.trim();
  const imgUrl = inputImg.value.trim();
  const rarity = inputRarity.value;
  const isRepeat = inputRepeat.checked;

  if (!name) {
    toast("Digite o nome do item!");
    inputName.focus();
    return;
  }

  const card = buildCard(name, imgUrl, rarity, isRepeat);
  grid.appendChild(card);
  checkEmpty();
  updateStats();
  toast(`"${name}" adicionado!`);

  inputName.value = "";
  inputImg.value = "";
  inputRepeat.checked = false;
  inputRarity.value = "Comum";
  inputName.focus();
}

btnAdd.onclick = addItem;
inputName.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addItem();
});

searchInput.addEventListener("input", () => {
  const q = searchInput.value.toLowerCase();
  grid.querySelectorAll(".card").forEach((c) => {
    c.style.display = c.dataset.name.includes(q) ? "" : "none";
  });
});

[
  {
    name: "Charizard Holo",
    img: "https://images.pokemontcg.io/base1/4_hires.png",
    rarity: "Lendário",
    repeat: false,
  },
  {
    name: "Pikachu Promo",
    img: "https://images.pokemontcg.io/base1/58_hires.png",
    rarity: "Raro",
    repeat: true,
  },
  {
    name: "Mewtwo",
    img: "https://images.pokemontcg.io/base1/10_hires.png",
    rarity: "Épico",
    repeat: false,
  },
  {
    name: "Bulbasaur",
    img: "https://images.pokemontcg.io/base1/44_hires.png",
    rarity: "Comum",
    repeat: true,
  },
].forEach((s) =>
  grid.appendChild(buildCard(s.name, s.img, s.rarity, s.repeat)),
);

checkEmpty();
updateStats();
