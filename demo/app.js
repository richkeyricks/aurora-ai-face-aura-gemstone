const ELEMENTS = {
  Wood: ["Green Jade", "Growth, calm, new beginnings. Feeds Fire, controls Earth."],
  Fire: ["Ruby", "Energy, courage, visibility. Creates Earth, controls Metal."],
  Earth: ["Citrine", "Stability, patience, steady fortune. Bears Metal, controls Water."],
  Metal: ["Moonstone", "Clarity, focus, clean decisions. Carries Water, controls Wood."],
  Water: ["Sapphire", "Intuition, flow, quiet depth. Nourishes Wood, controls Fire."]
};

function renderElementButtons() {
  const row = document.getElementById("row");
  Object.keys(ELEMENTS).forEach((name) => {
    const button = document.createElement("button");
    button.textContent = name;
    button.addEventListener("click", () => selectElement(name));
    row.appendChild(button);
  });
}

function selectElement(name) {
  const [stone, mood] = ELEMENTS[name];
  document.getElementById("stone").textContent = stone;
  document.getElementById("mood").textContent = name + ". " + mood;
}

renderElementButtons();
