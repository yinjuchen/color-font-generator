const palettePresets = [
  {
    name: "Gallery Warmth",
    colors: ["#F3EEE8", "#D8C3A5", "#A67C52", "#3E3A39"],
    preview: {
      kicker: "Soft editorial neutrality",
      title: "A tactile palette that feels warm, composed, and quietly luxurious.",
      body: "Balanced beige, oat, walnut, and charcoal create a visual language that feels premium without becoming heavy."
    }
  },
  {
    name: "Coastal Paper",
    colors: ["#F6F1EB", "#C9D6D0", "#7B8F8A", "#24323A"],
    preview: {
      kicker: "Muted coastal restraint",
      title: "Cool mineral tones bring calm structure to a minimal interface.",
      body: "A light paper base with misty green-grey accents gives the layout softness while preserving contrast and clarity."
    }
  },
  {
    name: "Rose Studio",
    colors: ["#FBF4F1", "#E7C8C0", "#B97A74", "#352C2A"],
    preview: {
      kicker: "Romantic contemporary",
      title: "Dusty rose and cocoa tones create an expressive but restrained mood.",
      body: "This system introduces warmth and personality while staying polished enough for a portfolio-caliber product surface."
    }
  },
  {
    name: "Ink + Moss",
    colors: ["#F4F2EC", "#B8C1B0", "#6E7C68", "#232A25"],
    preview: {
      kicker: "Grounded natural contrast",
      title: "Muted green anchored by deep ink feels clean, modern, and intelligent.",
      body: "The palette supports editorial typography especially well, giving body copy softness while preserving hierarchy."
    }
  },
  {
    name: "Lavender Stone",
    colors: ["#F7F4F8", "#D9D0E3", "#8C7A9E", "#2E2933"],
    preview: {
      kicker: "Subtle expressive coolness",
      title: "A pale violet cast brings character without overpowering the composition.",
      body: "Ideal for interfaces that want a little fashion or culture energy while still feeling sparse and sophisticated."
    }
  },
  {
    name: "Sand + Olive",
    colors: ["#F5EFE6", "#DCC9A3", "#8D8B55", "#2F312B"],
    preview: {
      kicker: "Earthy modernism",
      title: "Soft sand and olive introduce a more directional, design-forward atmosphere.",
      body: "This combination feels especially strong for creative tools, studios, and product concepts with an editorial edge."
    }
  }
];

const fontPairings = [
  { heading: "Playfair Display", body: "Inter" },
  { heading: "Instrument Serif", body: "Manrope" },
  { heading: "Newsreader", body: "Work Sans" },
  { heading: "Libre Baskerville", body: "Source Sans 3" },
  { heading: "Playfair Display", body: "Space Grotesk" },
  { heading: "Newsreader", body: "Inter" }
];

const paletteGrid = document.getElementById("paletteGrid");
const previewSwatches = document.getElementById("previewSwatches");
const shuffleBtn = document.getElementById("shuffleBtn");
const copyPaletteBtn = document.getElementById("copyPaletteBtn");
const copyPairingBtn = document.getElementById("copyPairingBtn");
const headingFontName = document.getElementById("headingFontName");
const bodyFontName = document.getElementById("bodyFontName");
const mockupCard = document.getElementById("mockupCard");
const mockupKicker = document.getElementById("mockupKicker");
const mockupTitle = document.getElementById("mockupTitle");
const mockupBody = document.getElementById("mockupBody");
const toast = document.getElementById("toast");

let currentPalette = palettePresets[0];
let currentPairing = fontPairings[0];
let toastTimer;

function pickRandomItem(array, excludeIndex = null) {
  if (array.length === 1) return { item: array[0], index: 0 };

  let index;
  do {
    index = Math.floor(Math.random() * array.length);
  } while (index === excludeIndex);

  return { item: array[index], index };
}

function renderPalette(palette) {
  paletteGrid.innerHTML = "";
  previewSwatches.innerHTML = "";

  palette.colors.forEach((hex, index) => {
    const colorCard = document.createElement("article");
    colorCard.className = "color-card";

    colorCard.innerHTML = `
      <div class="color-swatch" style="background:${hex}"></div>
      <div class="color-meta">
        <p class="color-name">Color ${index + 1}</p>
        <p class="color-hex">${hex}</p>
      </div>
      <button class="secondary-button copy-color" type="button" data-hex="${hex}" aria-label="Copy ${hex}">
        Copy
      </button>
    `;

    paletteGrid.appendChild(colorCard);

    const previewSwatch = document.createElement("div");
    previewSwatch.className = "preview-swatch";
    previewSwatch.style.background = hex;
    previewSwatches.appendChild(previewSwatch);
  });

  bindColorCopyButtons();
}

function applyPaletteToPreview(palette) {
  const [accent1, accent2, accent3, accent4] = palette.colors;

  document.documentElement.style.setProperty("--accent-1", accent1);
  document.documentElement.style.setProperty("--accent-2", accent2);
  document.documentElement.style.setProperty("--accent-3", accent3);
  document.documentElement.style.setProperty("--accent-4", accent4);

  mockupCard.style.background = `linear-gradient(180deg, ${accent3} 0%, #ffffff 100%)`;
  mockupCard.style.color = accent4;
  mockupTitle.style.color = accent4;
  mockupBody.style.color = hexToRGBA(accent4, 0.78);
  mockupKicker.textContent = palette.preview.kicker;
  mockupTitle.textContent = palette.preview.title;
  mockupBody.textContent = palette.preview.body;

  document.body.style.background = `
    radial-gradient(circle at top left, rgba(255,255,255,0.9), transparent 34%),
    linear-gradient(180deg, ${hexToRGBA(accent1, 0.55)} 0%, ${accent3} 100%)
  `;
}

function applyFontPairing(pairing) {
  headingFontName.textContent = pairing.heading;
  bodyFontName.textContent = pairing.body;

  document.documentElement.style.setProperty(
    "--heading-font",
    `"${pairing.heading}", Georgia, serif`
  );
  document.documentElement.style.setProperty(
    "--body-font",
    `"${pairing.body}", system-ui, sans-serif`
  );
}

function generateAesthetic() {
  const currentPaletteIndex = palettePresets.findIndex(
    (preset) => preset.name === currentPalette.name
  );

  const currentPairingIndex = fontPairings.findIndex(
    (pairing) =>
      pairing.heading === currentPairing.heading &&
      pairing.body === currentPairing.body
  );

  const nextPalette = pickRandomItem(palettePresets, currentPaletteIndex);
  const nextPairing = pickRandomItem(fontPairings, currentPairingIndex);

  currentPalette = nextPalette.item;
  currentPairing = nextPairing.item;

  renderPalette(currentPalette);
  applyPaletteToPreview(currentPalette);
  applyFontPairing(currentPairing);
}

function bindColorCopyButtons() {
  const colorButtons = document.querySelectorAll(".copy-color");

  colorButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const hex = button.dataset.hex;
      await copyText(hex, `Copied ${hex}`);
    });
  });
}

function bindFontCopyButtons() {
  const fontButtons = document.querySelectorAll(".copy-font");

  fontButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const targetId = button.dataset.copyTarget;
      const value = document.getElementById(targetId)?.textContent?.trim();

      if (value) {
        await copyText(value, `Copied ${value}`);
      }
    });
  });
}

async function copyText(text, successMessage) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMessage);
  } catch (error) {
    console.error("Copy failed:", error);
    showToast("Copy failed");
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("visible");
  }, 1800);
}

function hexToRGBA(hex, alpha = 1) {
  const sanitized = hex.replace("#", "");
  const bigint = parseInt(sanitized, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

shuffleBtn.addEventListener("click", generateAesthetic);

copyPaletteBtn.addEventListener("click", async () => {
  await copyText(currentPalette.colors.join(", "), "Palette copied");
});

copyPairingBtn.addEventListener("click", async () => {
  await copyText(
    `${currentPairing.heading} / ${currentPairing.body}`,
    "Font pairing copied"
  );
});

renderPalette(currentPalette);
applyPaletteToPreview(currentPalette);
applyFontPairing(currentPairing);
bindFontCopyButtons();