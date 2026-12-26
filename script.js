
function trackEvent(name) {
  if (window.goatcounter && window.goatcounter.count) {
    window.goatcounter.count({ path: name, event: true });
  }
}

const presets = {
  khawa: ["Biryani", "Burger", "Fuchka", "Bashay khabo", "Cha ar biscuit", "Khichuri", "Noodles", "Pizza", "Muri makha", "Dim bhaji ar bhat"],
  pora: ["Math", "English", "Bangla", "General Knowledge", "Computer", "Age ghum, pore pora", "Revision dao", "Mock test dao", "Note banao", "Bondhu ke porao"],
  ekhon: ["Pora shuru koro", "Hatahati kore aso", "Pani khao", "Phone rekhe dao", "Ekta video banao", "Bondhu ke call dao", "Room guchao", "Cha banao", "10 minute chokh bondho", "Kaj ta choto kore shuru koro"],
  adda: ["Cha er dokan", "Nodi pare hata", "Bashay adda", "Movie dekha", "Khela dekha", "Ajke ghum, kalke adda", "Fuchka party", "Park e bosha", "Purano golpo bola", "Board game khela"],
  ghum: ["20 minute ghum", "Age kaj, pore ghum", "Cha kheye fresh hou", "Ghumiye poro, kalke hero", "Mukh dhuye aso", "Alarm diye ghumao", "Hatahati, ghum palabe", "Ajke early ghum"],
  ghura: ["Park", "Nodi par", "Boi er dokan", "Cha er dokan", "Bashar chhad", "Notun rasta diye hata", "Bondhur basha", "Ajke bashai thako"],
  phone: ["Boi poro", "Gaan shono, phone dure", "Diary lekho", "Hatahati koro", "Poribar er sathe golpo", "Drawing koro", "Ranna try koro", "Chokh ke rest dao"],
  luck: ["Ajke bhalo din", "Choto risk nao", "Bondhu ke help koro", "Notun kichu try koro", "Dhonnobad bolo kauke", "Haso, luck asbe", "Kaj ta ajkei shesh koro", "Cha khao, sob thik hobe"]
};

const funnyLines = [
  "Bhaggo boleche, ekhon ar palano jabe na.",
  "Decision final. Appeal korle abar ghurao.",
  "Ami sudhu wheel ghuralam, dosh amar na.",
  "Mon ja chaichilo, wheel o tai bollo.",
  "Eita na manle, kalke abar confusion hobe.",
  "Screenshot niye bondhu ke pathao, se o confused hok.",
  "Wheel er kotha manle, din ta moja hobe."
];

let options = [...presets.khawa];
let lastResult = "";
let lastFunny = "";
let shareBlob = null;

const resultEl = document.getElementById("result");
const funnyEl = document.getElementById("funny");
const optionsEl = document.getElementById("options");
const shareBox = document.getElementById("shareBox");
const shareNote = document.getElementById("shareNote");
const preview = document.getElementById("sharePreview");
const downloadBtn = document.getElementById("downloadImage");
const shareBtn = document.getElementById("shareImage");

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
  trackEvent("spin");
  let ticks = 0;
  shareBox.hidden = true;
  preview.hidden = true;
  downloadBtn.hidden = true;
  shareBtn.hidden = true;
  shareBlob = null;
  shareNote.textContent = "";
  const timer = setInterval(() => {
    resultEl.textContent = options[Math.floor(Math.random() * options.length)];
    ticks += 1;
    if (ticks >= 18) {
      clearInterval(timer);
      lastResult = options[Math.floor(Math.random() * options.length)];
      lastFunny = funnyLines[Math.floor(Math.random() * funnyLines.length)];
      resultEl.textContent = lastResult;
      funnyEl.textContent = lastFunny;
      shareBox.hidden = false;
      makeShareImage();
    }
  }, 70);
});

function wrapText(ctx, text, maxWidth) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const word of words) {
    const test = line ? line + " " + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawShareImage() {
  const canvas = document.getElementById("shareCanvas");
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createLinearGradient(0, 0, 1080, 1080);
  gradient.addColorStop(0, "#fff7e6");
  gradient.addColorStop(1, "#e6f7ff");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1080, 1080);

  ctx.fillStyle = "#ffffff";
  roundedRect(ctx, 70, 110, 940, 860, 48);
  ctx.fill();

  ctx.textAlign = "center";
  ctx.fillStyle = "#1f2430";
  ctx.font = "800 84px system-ui, sans-serif";
  ctx.fillText("Ki Korbo?", 540, 270);

  ctx.fillStyle = "#4b5563";
  ctx.font = "400 36px system-ui, sans-serif";
  ctx.fillText("Wheel ghurao, decision nao", 540, 340);

  ctx.fillStyle = "#fff7e6";
  roundedRect(ctx, 140, 450, 800, 240, 36);
  ctx.fill();

  ctx.fillStyle = "#1f2430";
  ctx.font = "800 64px system-ui, sans-serif";
  const resultLines = wrapText(ctx, lastResult, 720);
  resultLines.slice(0, 3).forEach((line, index) => {
    ctx.fillText(line, 540, 545 + index * 76);
  });

  ctx.fillStyle = "#6b7280";
  ctx.font = "400 34px system-ui, sans-serif";
  const funnyLinesWrapped = wrapText(ctx, lastFunny, 780);
  funnyLinesWrapped.slice(0, 2).forEach((line, index) => {
    ctx.fillText(line, 540, 770 + index * 46);
  });

  ctx.fillStyle = "#ffb703";
  roundedRect(ctx, 290, 875, 500, 64, 32);
  ctx.fill();
  ctx.fillStyle = "#1f2430";
  ctx.font = "700 30px system-ui, sans-serif";
  ctx.fillText("farhan-sadiq-17.github.io/ki-korbo", 540, 917);

  return canvas;
}

let shareDataUrl = "";

function makeShareImage() {
  if (!lastResult) return;
  try {
    const canvas = drawShareImage();
    shareDataUrl = canvas.toDataURL("image/png");
    preview.src = shareDataUrl;
    preview.hidden = false;
    downloadBtn.hidden = false;
    shareBtn.hidden = false;
    shareNote.textContent = "Chobi ready. Download koro, ba Messenger e share koro. Download na hole chobitar upor long press kore save koro.";
    if (canvas.toBlob) {
      canvas.toBlob((blob) => { shareBlob = blob; }, "image/png");
    }
  } catch (error) {
    shareNote.textContent = "Chobi banate problem holo. Abar Ghurao diye try koro.";
  }
}

document.getElementById("makeImage").addEventListener("click", () => {
  trackEvent("make-image");
  makeShareImage();
});

downloadBtn.addEventListener("click", () => {
  if (!shareDataUrl) makeShareImage();
  if (!shareDataUrl) return;
  const link = document.createElement("a");
  link.href = shareDataUrl;
  link.download = "ki-korbo-result.png";
  document.body.appendChild(link);
  link.click();
  link.remove();
  shareNote.textContent = "Download shuru hoyeche. Na hole uporer chobitar upor long press kore save koro, tarpor Facebook ba Messenger e diye dao.";
});

shareBtn.addEventListener("click", async () => {
  trackEvent("share-messenger");
  if (!shareBlob && shareDataUrl) {
    try { shareBlob = await (await fetch(shareDataUrl)).blob(); } catch { shareBlob = null; }
  }
  if (!shareBlob) { downloadBtn.click(); return; }
  const file = new File([shareBlob], "ki-korbo-result.png", { type: "image/png" });
  const shareData = {
    title: "Ki Korbo?",
    text: "Ki Korbo decision: " + lastResult + ". Confused? Wheel ghurao, decision nao. https://farhan-sadiq-17.github.io/ki-korbo/",
    files: [file]
  };
  if (navigator.canShare && navigator.canShare(shareData)) {
    try {
      await navigator.share(shareData);
      shareNote.textContent = "Share hoye geche.";
      return;
    } catch {
      shareNote.textContent = "Share cancel hoyeche. Chaile chobi download kore pathao.";
      return;
    }
  }
  if (navigator.share) {
    try {
      await navigator.share({ title: shareData.title, text: shareData.text, url: "https://farhan-sadiq-17.github.io/ki-korbo/" });
      shareNote.textContent = "Link share hoyeche. Chobi chaile download kore pathao.";
      return;
    } catch {
      shareNote.textContent = "Share cancel hoyeche. Chobi download kore pathao.";
      return;
    }
  }
  shareNote.textContent = "Ei browser e direct share nai. Chobi download kore Messenger e diye dao.";
  downloadBtn.click();
});

document.getElementById("shareFacebook").addEventListener("click", () => {
  trackEvent("share-facebook");
  const url = encodeURIComponent("https://farhan-sadiq-17.github.io/ki-korbo/");
  window.open("https://www.facebook.com/sharer/sharer.php?u=" + url, "_blank", "noopener,width=640,height=560");
  shareNote.textContent = "Facebook share khuleche. Chobi chaile age chobi download kore post e diye dao.";
});

document.getElementById("copy").addEventListener("click", async (event) => {
  const text = "Ki Korbo decision: " + lastResult + ". Confused? Wheel ghurao, decision nao. https://farhan-sadiq-17.github.io/ki-korbo/";
  try {
    await navigator.clipboard.writeText(text);
    event.target.textContent = "Copy hoyeche ✅";
  } catch {
    event.target.textContent = text;
  }
});

setPreset("khawa");
