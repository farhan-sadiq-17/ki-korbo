const presets = {
  khawa: ["Biryani", "Burger", "Fuchka", "Bashay khabo", "Cha ar biscuit", "Khichuri"],
  pora: ["Math", "English", "Bangla", "General Knowledge", "Computer", "Age ghum, pore pora"],
  ekhon: ["Pora shuru koro", "Hatahati kore aso", "Pani khao", "Phone rekhe dao", "Ekta video banao", "Bondhu ke call dao"],
  adda: ["Cha er dokan", "Nodi pare hata", "Bashay adda", "Movie dekha", "Khela dekha", "Ajke ghum, kalke adda"]
};

const funnyLines = [
  "Bhagyo boleche, ekhon ar palano jabe na.",
  "Decision final. Appeal korle abar ghurao.",
  "Ami sudhu wheel ghuralam, dosh amar na.",
  "Mon ja chaichilo, wheel o tai bollo.",
  "Eita na manle, kalke abar confusion hobe."
];

let options = [...presets.khawa];
let lastResult = "";

const resultEl = document.getElementById("result");
const funnyEl = document.getElementById("funny");
const optionsEl = document.getElementById("options");
const copyBtn = document.getElementById("copy");

function showOptions() {
  optionsEl.textContent = "Option gula: " + options.join(", ");
}

function setPreset(name) {
  options = [...presets[name]];
  document.querySelectorAll("#presets button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.preset === name);
  });
  showOptions();
}

document.querySelectorAll("#presets button").forEach((btn) => {
  btn.addEventListener("click", () => setPreset(btn.dataset.preset));
});

document.getElementById("useCustom").addEventListener("click", () => {
  const text = document.getElementById("customOptions").value;
  const custom = text.split(",").map((item) => item.trim()).filter(Boolean);
  if (custom.length < 2) {
    resultEl.textContent = "Kom pokkhe 2 ta option dao 😅";
    funnyEl.textContent = "Ekta option hole decision to age thekei neya.";
    return;
  }
  options = custom;
  document.querySelectorAll("#presets button").forEach((btn) => btn.classList.remove("active"));
  showOptions();
  resultEl.textContent = "Ready. Ekhon ghurao 🎡";
  funnyEl.textContent = "";
});

document.getElementById("spin").addEventListener("click", () => {
  let ticks = 0;
  copyBtn.hidden = true;
  const timer = setInterval(() => {
    resultEl.textContent = options[Math.floor(Math.random() * options.length)];
    ticks += 1;
    if (ticks >= 18) {
      clearInterval(timer);
      lastResult = options[Math.floor(Math.random() * options.length)];
      resultEl.textContent = lastResult;
      funnyEl.textContent = funnyLines[Math.floor(Math.random() * funnyLines.length)];
      copyBtn.hidden = false;
    }
  }, 70);
});

copyBtn.addEventListener("click", async () => {
  const text = "Ki Korbo decision: " + lastResult + ". Confused? Wheel ghurao, decision nao.";
  try {
    await navigator.clipboard.writeText(text);
    copyBtn.textContent = "Copy hoyeche ✅";
  } catch {
    copyBtn.textContent = text;
  }
});

setPreset("khawa");
