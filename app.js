const languages = ["en", "ru", "pt"];
let lang = navigator.language.split("-")[0];
try {
  lang = localStorage.getItem("nightcap.lang") || lang;
} catch {}
if (!languages.includes(lang)) lang = "en";
const tr = (words) =>
  typeof words === "string" ? words : words[languages.indexOf(lang)];
const icon = (path) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="${path}"/></svg>`;
const arrow = icon("M3 12h17m-6-6 6 6-6 6");
const printer = icon("M6 8V3h12v5M6 17H3V8h18v9h-3M6 13h12v8H6zM17 10.5h1");
const logo = icon("M2 5h20L12 15zM12 15v7m-5 0h10M6 9h12M16 9l5-8");
const art = (d) =>
  d.art ? `<div class="art"><img src="${d.art}" alt=""></div>` : "";
const summary = (d) =>
  d.ingredients.map(([, label]) => `<span>${tr(label)}</span>`).join(", ");
const menu = ["Tonight’s Menu", "Меню на вечер", "Menu da noite"];
const all = ["All cocktails", "Все коктейли", "Todos os cocktails"];
function home() {
  return `<div class="hero"><small>✦ &nbsp; ${tr(["House selection", "Выбор дома", "Seleção da casa"])} &nbsp; ✦</small><h1>${tr(menu)}</h1></div>
<section class="cards">${tonight
    .map((id) => {
      const d = drinks[id];
      return `<a class="card" href="#${id}">${art(d)}<h2>${d.name}</h2><i>${summary(d)}</i><p>${tr(d.description)}</p><strong>${tr(["View recipe", "Рецепт", "Ver receita"])} ${arrow}</strong></a>`;
    })
    .join("")}</section>
<footer><span>✦</span></footer><aside><img src="qr.svg" alt="QR"><br>${tr(["Scan for recipes", "Сканируйте для просмотра рецептов", "Leia o código para ver as receitas"])}</aside>`;
}
function catalogue() {
  return `<section class="list"><h1>${tr(all)}</h1>${Object.keys(drinks)
    .sort((a, b) => drinks[a].name.localeCompare(drinks[b].name))
    .map(
      (id) =>
        `<a href="#${id}">${art(drinks[id])}<div><h2>${drinks[id].name}</h2>${summary(drinks[id])}</div>${arrow}</a>`,
    )
    .join("")}</section>`;
}
function gcd(a, b) {
  return b ? gcd(b, a % b) : a;
}
function recipe(d) {
  const amounts = d.ingredients.map(([ml]) => ml);
  const unit = amounts.flat().filter(Number.isFinite).reduce(gcd);
  const parts = amounts.map((ml) =>
    ml === null
      ? null
      : [ml]
          .flat()
          .map((n) => n / unit)
          .join("–"),
  );
  const mlLabel = lang === "ru" ? "мл" : "ml";
  return `<article><div>${art(d)}<h1>${d.name}</h1><p>${tr(d.description)}</p><b>${tr(["Method", "Метод", "Método"])}</b> · ${tr(d.method)}<br><b>${tr(["Glass", "Бокал", "Copo"])}</b> · ${tr(d.glass)}</div>
<div><h2>${tr(["Ingredients", "Ингредиенты", "Ingredientes"])}</h2>
<table>
<caption>${tr(["Ratio", "Пропорции", "Proporção"])} <b>${parts.filter(Boolean).join(" : ")}</b></caption>
<thead><tr><th>${tr(["Ingredient", "Ингредиент", "Ingrediente"])}</th><th>${tr(["Parts", "Части", "Partes"])}</th><th>${tr(["1 drink", "1 порция", "1 dose"])}</th></tr></thead>
<tbody>${d.ingredients.map(([ml, label, quantity], i) => `<tr><th scope="row">${tr(label)}</th><td>${parts[i] ?? "—"}</td><td class="${quantity ? "quantity" : ""}">${quantity ? tr(quantity) : [ml].flat().join("–") + " " + mlLabel}</td></tr>`).join("")}</tbody>
</table>
<h2>${tr(["How to make it", "Приготовление", "Preparação"])}</h2><ol>${d.steps.map((step) => `<li>${tr(step)}</li>`).join("")}</ol></div></article>`;
}
function render() {
  document.documentElement.lang = lang;
  const id = location.hash.slice(1);
  const d = Object.hasOwn(drinks, id) ? drinks[id] : null;
  const isList = id === "all";
  document.title = (d?.name || tr(isList ? all : menu)) + " · Nightcap";
  const printLabel = tr(["Print menu", "Печать меню", "Imprimir menu"]);
  document.querySelector("header").innerHTML =
    `<a class="brand" href="#">${logo}Nightcap</a><nav>
${d || isList ? `<a href="#">← ${tr(menu)}</a>` : ""}
${!isList ? `<a href="#all">${tr(all)}</a>` : ""}
${!d && !isList ? `<button id="print" aria-label="${printLabel}">${printer}<span>${printLabel}</span></button>` : ""}</nav>
<div class="languages">${languages.map((l, i) => `<button lang="${l}" title="${["English", "Русский", "Português"][i]}" aria-pressed="${lang === l}" data-lang="${l}">${l.toUpperCase()}</button>`).join("")}</div>`;
  document.querySelector("main").innerHTML = d
    ? recipe(d)
    : isList
      ? catalogue()
      : home();
}
document.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;
  if (button.id === "print") return window.print();
  lang = button.dataset.lang;
  try {
    localStorage.setItem("nightcap.lang", lang);
  } catch {}
  render();
  document.querySelector("[aria-pressed=true]").focus({ preventScroll: true });
});
window.onhashchange = () => {
  render();
  window.scrollTo(0, 0);
};
render();
