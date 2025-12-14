const grid = document.getElementById("grid");

let columns = 0;
let rows = 0;
let revealed = false;
if (grid && !revealed) {
  document.body.style.overflow = "hidden";
}

function createGrid() {
  grid.innerHTML = "";

  const size = window.innerWidth > 800 ? 100 : 60;
  columns = Math.ceil(window.innerWidth / size);
  rows = Math.ceil(window.innerHeight / size);

  grid.style.gridTemplateColumns = `repeat(${columns}, 1fr)`;
  grid.style.gridTemplateRows = `repeat(${rows}, 1fr)`;

  const total = columns * rows;

  for (let i = 0; i < total; i++) {
    const tile = document.createElement("div");
    tile.className = "tile";

    tile.dataset.col = i % columns;
    tile.dataset.row = Math.floor(i / columns);

    tile.addEventListener("pointerdown", () => reveal(tile));

    grid.appendChild(tile);
  }
}

function reveal(tile) {
  if (revealed) return;
  revealed = true;

  const fromIndex =
    Number(tile.dataset.row) * columns + Number(tile.dataset.col);
  anime({
    targets: "#grid-hint",
    opacity: 0,
    duration: 300,
    easing: "easeOutQuad"
  });
  anime({
    targets: ".tile",
    opacity: 0,
    delay: anime.stagger(50, {
      grid: [columns, rows],
      from: fromIndex
    }),
    duration: 600,
    easing: "easeOutQuad",
    complete: () => {
      grid.remove();
      document.body.style.overflow = "auto";
      document.getElementById("grid-hint").style.display = "none";
    }
  });
}

createGrid();

window.addEventListener("resize", () => {
  if (!revealed) createGrid();
});

// allow keyboard users to reveal the grid
window.addEventListener("keydown", (e) => {
  if (revealed) return;

  if (e.key === "Enter" || e.key === " ") {
    reveal(grid.firstChild);
  }
});