function hexToRgb(hex) {
  const bigint = parseInt(hex.replace("#", ""), 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return { r, g, b };
}

function rgbToHex({ r, g, b }) {
  return "#" + [r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("");
}

function lerp(start, end, t) {
  return Math.round(start + (end - start) * t);
}

function interpolateColors(startColor, endColor, steps) {
  const colors = [];

  for (let i = 0; i < steps; i++) {
    const t = i / (steps - 1);
    const r = lerp(startColor.r, endColor.r, t);
    const g = lerp(startColor.g, endColor.g, t);
    const b = lerp(startColor.b, endColor.b, t);
    colors.push({ r, g, b });
  }

  return colors;
}

function renderBoxes() {
  const startHex = document.getElementById("startColor").value;
  const endHex = document.getElementById("endColor").value;
  const steps = parseInt(document.getElementById("steps").value);

  const startRGB = hexToRgb(startHex);
  const endRGB = hexToRgb(endHex);

  const colorList = interpolateColors(startRGB, endRGB, steps);

  const container = document.getElementById("colorContainer");
  container.innerHTML = "";

  colorList.forEach((color) => {
    const div = document.createElement("div");
    div.className = "color-box";
    div.style.backgroundColor = rgbToHex(color);
    container.appendChild(div);
  });
}

document.getElementById("steps").addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    renderBoxes();
  }
});

document.getElementById("startColor").addEventListener("change", renderBoxes);
document.getElementById("endColor").addEventListener("change", renderBoxes);

renderBoxes();
