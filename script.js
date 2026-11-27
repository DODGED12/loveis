/* ====== Настройки ====== */
const CONFIG = {
  password: "14022026", 
  wrongText: "Ща пиздиться будем, отвечаю. Ещё скажи что дату не помнишь🙄",
  letterText: `Юля!

Куранты смолкли, снег кружил,
Ты так мила была в ту ночь,
Что я забыл, куда хотел
И лишь с тобою быть мечтал

Нас делят сотни километров,
Но каждый шаг к тебе ведёт:
Сквозь вьюги, пробки, гул ветров
Я еду к той, чьё сердце ждёт.

Ты добрая, хоть и вспыльчивой бываешь,
Гроза пройдёт, а ты опять сияешь.
Когда улыбаешься ты мне,
Всё замирает, как во сне.

Считаю дни до наших встреч,
Мечтаю губ твоих коснуться,
Прощаясь, я теряю речь,
До слёз не в силах улыбнуться.`,
  photo: "photo.jpg",
  captionText: "Люблю тебя❤"
};

const $ = (s) => document.querySelector(s);
const screens = document.querySelectorAll(".screen");
let current = "lock";

function show(id) {
  screens.forEach((s) => s.classList.toggle("active", s.id === id));
  current = id;
  if (id === "letter") renderLetter();
  if (id === "photo") renderPhoto();
}

/* --- Пароль --- */
const dots = document.querySelectorAll("#dots b");
const modal = $("#modal");
let entered = "";

function paintDots() {
  dots.forEach((d, i) => d.classList.toggle("on", i < entered.length));
}
function press(k) {
  if (current !== "lock" || modal.classList.contains("open")) return;
  if (k === "del") entered = entered.slice(0, -1);
  else if (entered.length < 8) entered += k;
  paintDots();
  if (entered.length === 8) setTimeout(check, 250);
}
function check() {
  if (entered === CONFIG.password) {
    show("env1");
  } else {
    const box = $("#dots");
    box.classList.add("shake");
    setTimeout(() => box.classList.remove("shake"), 500);
    $("#modalText").textContent = CONFIG.wrongText;
    modal.classList.add("open");
    $("#modalOk").focus();
  }
}
$("#keypad").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b) press(b.dataset.k);
});
$("#modalOk").addEventListener("click", () => {
  modal.classList.remove("open");
  entered = "";
  paintDots();
});
document.addEventListener("keydown", (e) => {
  if (/^\d$/.test(e.key)) press(e.key);
  else if (e.key === "Backspace") press("del");
});

/* --- Конверты --- */
document.querySelectorAll(".envelope").forEach((env) => {
  env.addEventListener("click", () => {
    if (env.classList.contains("open")) return;
    env.classList.add("open");
    setTimeout(() => show(env.dataset.next), 2000);
  });
});

/* --- Письмо --- */
function renderLetter() {
  const paper = $("#paper");
  const btn = $("#toEnv2");
  paper.innerHTML = "";
  btn.classList.remove("ready");
  const parts = CONFIG.letterText.trim().split(/\n\s*\n/);
  parts.forEach((t, i) => {
    const p = document.createElement("p");
    p.textContent = t.trim();
    p.style.animationDelay = 0.5 + i * 1.2 + "s";
    paper.appendChild(p);
  });
  setTimeout(() => btn.classList.add("ready"), (0.5 + parts.length * 1.2 + 0.4) * 1000);
}
$("#toEnv2").addEventListener("click", () => show("env2"));

/* --- Фото --- */
function renderPhoto() {
  const img = $("#img");
  $("#frame").classList.remove("broken");
  img.onerror = () => $("#frame").classList.add("broken");
  img.src = CONFIG.photo;
  $("#caption").textContent = CONFIG.captionText;
}

/* --- Сердечки на фоне --- */
(function hearts() {
  const box = $("#hearts");
  for (let i = 0; i < 14; i++) {
    const h = document.createElement("span");
    h.textContent = "♥";
    h.style.left = Math.random() * 100 + "%";
    h.style.fontSize = 10 + Math.random() * 16 + "px";
    h.style.animationDuration = 9 + Math.random() * 9 + "s";
    h.style.animationDelay = -Math.random() * 14 + "s";
    box.appendChild(h);
  }
})();
