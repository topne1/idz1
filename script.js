"use strict";

const ALPHABET = "АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ";
const MAX_MISTAKES = 6;

const words = [
  { word: "ДЕРЖПРОМ", hint: "Будівля на фото" },
  { word: "КОНСТРУКТИВІЗМ", hint: "Архітектурний стиль Держпрому" },
  { word: "ЛОПАНЬ", hint: "Річка в центрі міста" },
  { word: "СЛОБОЖАНЩИНА", hint: "Історичний край навколо Харкова" },
  { word: "САЛТІВКА", hint: "Найбільший житловий масив" },
  { word: "БАРАБАШОВО", hint: "Відомий ринок" },
  { word: "СУМСЬКА", hint: "Вулиця в центрі" },
  { word: "КАРАЗІН", hint: "Засновник університету" },
  { word: "МЕТАЛІСТ", hint: "Футбольний клуб" },
  { word: "СТУДЕНТ", hint: "Їх у місті дуже багато" },
  { word: "ТРАМВАЙ", hint: "Їздить містом по рейках" },
  { word: "ТРАКТОР", hint: "Машина, яку випускав ХТЗ" },
  { word: "ФОНТАН", hint: "Він є в «Дзеркальному струмені»" },
  { word: "ЗООПАРК", hint: "Розташований біля саду Шевченка" }
];

const wordText = document.getElementById("word");
const hintText = document.getElementById("hint");
const mistakesText = document.getElementById("mistakes");
const keyboard = document.getElementById("keyboard");
const lights = document.querySelectorAll(".light");
const resultDialog = document.getElementById("result");
const resultTitle = document.getElementById("result-title");
const resultWord = document.getElementById("result-word");

let current = null;
let guessed = [];
let mistakes = 0;
let isOver = false;

function startGame() {
  let next = current;
  while (next === current) {
    next = words[Math.floor(Math.random() * words.length)];
  }

  current = next;
  guessed = [];
  mistakes = 0;
  isOver = false;
  hintText.textContent = current.hint;
  resultDialog.close();
  render();
}

function guess(letter) {
  if (isOver || guessed.includes(letter)) {
    return;
  }

  guessed.push(letter);

  if (!current.word.includes(letter)) {
    mistakes++;
  }

  const isWin = current.word.split("").every((item) => guessed.includes(item));
  isOver = isWin || mistakes === MAX_MISTAKES;
  render();

  if (isOver) {
    resultTitle.textContent = isWin ? "Перемога!" : "Поразка: світло згасло";
    resultWord.textContent = current.word;
    resultDialog.showModal();
  }
}

function render() {
  wordText.textContent = current.word
    .split("")
    .map((letter) => (guessed.includes(letter) || isOver ? letter : "_"))
    .join(" ");

  mistakesText.textContent = mistakes;

  lights.forEach((light, index) => {
    light.classList.toggle("off", index < mistakes);
  });

  for (const key of keyboard.children) {
    const letter = key.textContent;
    const isUsed = guessed.includes(letter);
    key.disabled = isUsed || isOver;
    key.classList.toggle("correct", isUsed && current.word.includes(letter));
    key.classList.toggle("wrong", isUsed && !current.word.includes(letter));
  }
}

for (const letter of ALPHABET) {
  const key = document.createElement("button");
  key.type = "button";
  key.textContent = letter;
  key.addEventListener("click", () => guess(letter));
  keyboard.appendChild(key);
}

document.addEventListener("keydown", (event) => {
  const letter = event.key.toUpperCase();
  if (letter.length === 1 && ALPHABET.includes(letter) && !event.ctrlKey) {
    guess(letter);
  }
});

document.querySelectorAll(".new-game").forEach((button) => {
  button.addEventListener("click", startGame);
});

startGame();
