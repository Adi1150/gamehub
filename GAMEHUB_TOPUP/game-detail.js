const params = new URLSearchParams(window.location.search);
const slug = params.get("game");
const game = GAMEHUB_GAMES.find(item => item.slug === slug);

document.querySelector("#menuBtn").addEventListener("click", () => {
  document.querySelector(".topbar nav").classList.toggle("open");
});

if (!game) {
  document.querySelector(".game-detail-page").innerHTML = `
    <section class="detail-section">
      <h1>ไม่พบเกมที่ต้องการ</h1>
      <p>เกมนี้อาจยังไม่มีใน GAMEHUB หรือ URL ไม่ถูกต้อง</p>
      <a class="button button-primary" href="index.html#games">กลับไปเลือกเกม</a>
    </section>`;
} else {
  document.title = `${game.name} — GAMEHUB`;
  document.querySelector('meta[name="description"]').content = `${game.name}: ข้อมูลเกม เทคนิค และคู่มือบน GAMEHUB`;
  document.querySelector("#detailEmoji").textContent = game.emoji;
  document.querySelector("#detailCategory").textContent = game.category;
  document.querySelector("#detailName").textContent = game.name;
  document.querySelector("#detailDescription").textContent = game.description;
  document.querySelector("#detailPlatform").textContent = `แพลตฟอร์ม: ${game.platform}`;
  document.querySelector("#detailOverview").textContent = game.overview;
  document.querySelector("#detailTips").innerHTML = game.tips.map(tip => `<li>${tip}</li>`).join("");
  document.querySelector("#detailGuides").innerHTML = game.guides.map(guide => `
    <article class="guide-card">
      <div class="guide-visual visual-blue">📘</div>
      <div class="guide-info"><span>${game.name.toUpperCase()}</span><h3>${guide.title}</h3><p>${guide.description}</p></div>
    </article>`).join("");
}
