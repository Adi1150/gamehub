const grid = document.querySelector("#gameGrid");
const empty = document.querySelector("#emptyState");
let activeFilter = "ทั้งหมด";
let searchTerm = "";

function renderGames(){
  const filtered = GAMEHUB_GAMES.filter(game => {
    const matchesCategory = activeFilter === "ทั้งหมด" || game.category === activeFilter;
    const haystack = `${game.name} ${game.category} ${game.platform} ${game.description}`.toLowerCase();
    return matchesCategory && haystack.includes(searchTerm.toLowerCase());
  });

  grid.innerHTML = filtered.map(game => `
    <a class="game-card" href="game.html?game=${encodeURIComponent(game.slug)}">
      <div class="game-art"><span>${game.emoji}</span></div>
      <div class="game-info">
        <h3>${game.name}</h3>
        <p>${game.description}</p>
        <div class="game-meta"><b>${game.category}</b><span>${game.platform}</span></div>
      </div>
    </a>`).join("");

  empty.classList.toggle("hidden", filtered.length > 0);
}

document.querySelector("#filters").addEventListener("click", event => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;
  document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  activeFilter = button.dataset.filter;
  renderGames();
});

document.querySelector("#searchInput").addEventListener("input", event => {
  searchTerm = event.target.value.trim();
  renderGames();
});
document.querySelector("#searchBtn").addEventListener("click", () => {
  document.querySelector("#games").scrollIntoView({behavior:"smooth"});
});
document.querySelector("#menuBtn").addEventListener("click", () => {
  document.querySelector(".topbar nav").classList.toggle("open");
});

const dialog = document.querySelector("#calcDialog");
document.querySelector("#openCalc").addEventListener("click", () => dialog.showModal());
function calculateEdpi(){
  const dpi = Number(document.querySelector("#dpiInput").value);
  const sens = Number(document.querySelector("#sensInput").value);
  document.querySelector("#edpiResult").textContent =
    dpi > 0 && sens > 0 ? (dpi * sens).toLocaleString("en-US",{maximumFractionDigits:2}) : "—";
}
document.querySelector("#dpiInput").addEventListener("input", calculateEdpi);
document.querySelector("#sensInput").addEventListener("input", calculateEdpi);

renderGames();
