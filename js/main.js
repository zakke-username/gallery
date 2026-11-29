import { mediaData } from "./data.js";

const mediaWrapper = document.getElementById("media-wrapper");
const descriptions = document.getElementById("descriptions");
const thumbnails = document.getElementById("thumbnails");

function createmediaElement(itemData, index) {
  let m;
  if (itemData.type === "image") {
    m = document.createElement("img");
    m.src = `assets/images/${itemData.file}`;
    m.alt = itemData.alt ?? "";
  } else if (itemData.type === "video") {
    m = document.createElement("video");
    m.src = `assets/videos/${itemData.file}`;
    m.muted = true;
    m.loop = true;
    m.playsInline = true;
    m.preload = "metadata";
  } else {
    throw new Error(`Unknown media type: ${itemData.type}`);
  }
  m.classList.add("media");
  m.dataset.index = index;
  return m;
}

function createDescriptionElement(itemData, index) {
  const d = document.createElement("div");
  d.id = `item-${index}`;
  d.classList.add("description");
  d.dataset.index = index;
  if (itemData.title) {
    const title = document.createElement("h3");
    title.innerText = itemData.title;
    d.appendChild(title);
  }
  if (itemData.description) {
    const text = document.createElement("p");
    text.innerText = itemData.description;
    d.appendChild(text);
  }
  return d;
}

function createThumbnail(itemData, index) {
  const link = document.createElement("a");
  link.href = `#item-${index}`;
  const image = document.createElement("img");
  if (itemData.type === "video") {
    image.src = `assets/thumbnails/${itemData.thumbnail}`;
  } else {
    image.src = `assets/images/${itemData.file}`;
  }
  image.classList.add("thumbnail");
  link.appendChild(image);
  return link;
}

function observeDescriptions() {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) displayMedia(entry.target.dataset.index);
    }
  });
  document
    .querySelectorAll(".description")
    .forEach((description) => observer.observe(description));
}

function displayMedia(index) {
  document.querySelectorAll(".media").forEach((element) => {
    const isVisible = element.dataset.index === index;
    const wasVisible = element.classList.contains("visible");
    element.classList.toggle("visible", isVisible);
    // Autoplay videos
    if (element.tagName === "VIDEO") {
      if (isVisible) {
        if (!wasVisible) element.currentTime = 0;
        element.play().catch(() => {});
      } else {
        element.pause();
      }
    }
  });
}

function setupZoomToggle() {
  const zoomButton = document.getElementById("zoom-toggle");
  zoomButton.addEventListener("click", () => {
    const isZoomed = mediaWrapper.classList.toggle("zoomed");
    zoomButton.textContent = isZoomed ? "🔎-" : "🔎+";
  });
}

function setupThemeToggle() {
  const themeButton = document.getElementById("theme-toggle");
  themeButton.addEventListener("click", () => {
    const isLight = document.documentElement.classList.toggle("light");
    themeButton.textContent = isLight ? "🔅" : "🔆";
  });
}

mediaData.forEach((itemData, index) => {
  mediaWrapper.appendChild(createmediaElement(itemData, index));
  descriptions.appendChild(createDescriptionElement(itemData, index));
  thumbnails.appendChild(createThumbnail(itemData, index));
});
observeDescriptions();
setupThemeToggle();
setupZoomToggle();
displayMedia("0");
