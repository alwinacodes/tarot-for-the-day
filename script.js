const cards = [
  { name: "The Fool", symbol: "🎒", meaning: "A fresh start. Try something new without overthinking it." },
  { name: "The Magician", symbol: "🪄", meaning: "You already have the tools. Put your skills to work." },
  { name: "The High Priestess", symbol: "🌙", meaning: "Trust your intuition. Listen before you act." },
  { name: "The Empress", symbol: "🌷", meaning: "Growth and care. Nurture what you want to flourish." },
  { name: "The Emperor", symbol: "👑", meaning: "Structure and discipline. Make a plan and lead." },
  { name: "The Hierophant", symbol: "📜", meaning: "Learn from tradition or a good teacher." },
  { name: "The Lovers", symbol: "💞", meaning: "Connection and choice. Pick what matches your values." },
  { name: "The Chariot", symbol: "🏇", meaning: "Willpower wins. Stay focused and move forward." },
  { name: "Strength", symbol: "🦁", meaning: "Quiet courage. Patience beats force." },
  { name: "The Hermit", symbol: "🏮", meaning: "Take time alone to think things through." },
  { name: "Wheel of Fortune", symbol: "🎡", meaning: "Things are turning. Adapt to the change." },
  { name: "Justice", symbol: "⚖️", meaning: "Be fair and honest. Actions have results." },
  { name: "The Hanged Man", symbol: "🙃", meaning: "Pause and look from a different angle." },
  { name: "Death", symbol: "🦋", meaning: "An ending that makes room for change." },
  { name: "Temperance", symbol: "🏺", meaning: "Balance and moderation. Don't rush." },
  { name: "The Devil", symbol: "⛓️", meaning: "Notice the habits that are holding you back." },
  { name: "The Tower", symbol: "⚡", meaning: "Sudden change. Rebuild on stronger ground." },
  { name: "The Star", symbol: "⭐", meaning: "Hope and healing. Keep believing." },
  { name: "The Moon", symbol: "🌫️", meaning: "Things are unclear. Check before you assume." },
  { name: "The Sun", symbol: "☀️", meaning: "Joy and success. Enjoy the good energy." },
  { name: "Judgement", symbol: "📯", meaning: "Reflect honestly and answer your calling." },
  { name: "The World", symbol: "🌍", meaning: "Completion. Celebrate how far you've come." }
];

document.getElementById("draw").addEventListener("click", () => {
  const card = cards[Math.floor(Math.random() * cards.length)];
  document.getElementById("symbol").textContent = card.symbol;
  document.getElementById("name").textContent = card.name;
  document.getElementById("meaning").textContent = card.meaning;
});
