const cards = document.querySelector("#cards");
const statusText = document.querySelector("#status");
const search = document.querySelector("#search");
let destinations = [];

function addText(parent, tag, text, className = "") {
  const element = document.createElement(tag);
  element.textContent = text;
  element.className = className;
  parent.append(element);
}

function showCards() {
  const query = search.value.trim().toLowerCase();
  const found = destinations.filter((item) =>
    `${item.name} ${item.category}`.toLowerCase().includes(query));
  cards.replaceChildren();
  statusText.textContent = found.length ? "" : "Nothing found.";
  found.forEach((item) => {
    const card = document.createElement("article");
    card.className = "destination-card";
    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.name;
    const content = document.createElement("div");
    content.className = "card-content";
    addText(content, "span", item.category, "card-number");
    addText(content, "h3", item.name);
    addText(content, "p", item.description);
    card.append(image, content);
    cards.append(card);
  });
}

async function loadCards() {
  try {
    const response = await fetch("/api/destinations");
    if (!response.ok) throw new Error("Bad response");
    destinations = await response.json();
    showCards();
    search.addEventListener("input", showCards);
  } catch (error) {
    statusText.textContent = "Could not load destinations. Please try again later.";
  }
}

loadCards();
